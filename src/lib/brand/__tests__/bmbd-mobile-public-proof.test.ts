import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:net";
import { describe, expect, it } from "vitest";

type Viewport = { width: number; height: number };
type CdpMessage = {
  id?: number;
  method?: string;
  params?: unknown;
  result?: unknown;
  error?: { message?: string };
};
type PendingRequest = {
  resolve: (value: unknown) => void;
  reject: (reason: Error) => void;
};
type Observation = {
  path: string;
  viewport: Viewport;
  status: number | null;
  width: number;
  scrollWidth: number;
  overflow: boolean;
  title: string;
  lang: string;
  hasViewportMeta: boolean;
  languageControls: string[];
  exceptions: string[];
};
type PageMetrics = Omit<Observation, "path" | "viewport" | "status" | "exceptions">;

const routes = ["/", "/menu", "/order", "/checkout"] as const;
const viewports: Viewport[] = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
];

async function getAvailablePort(): Promise<number> {
  const server = createServer();
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  if (!address || typeof address === "string") {
    server.close();
    throw new Error("Unable to allocate a local Chrome debugging port");
  }
  const port = address.port;
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  return port;
}

function findChrome(): string | null {
  const candidates = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"];
  for (const candidate of candidates) {
    const result = spawnSync("which", [candidate], { encoding: "utf8" });
    if (result.status === 0 && result.stdout.trim()) return result.stdout.trim();
  }
  return null;
}

async function waitForJson<T>(url: string, timeoutMs = 20000): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  let lastError: unknown;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(1000),
      });
      if (response.ok) return (await response.json()) as T;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Chrome DevTools did not become ready: ${String(lastError ?? "timeout")}`);
}

class CdpClient {
  private seq = 0;
  private readonly pending = new Map<number, PendingRequest>();
  readonly exceptions: string[] = [];
  readonly responses: Array<{ url: string; status: number; type: string }> = [];

  private constructor(private readonly ws: WebSocket) {
    ws.onmessage = (event) => {
      const message = JSON.parse(String(event.data)) as CdpMessage;
      if (typeof message.id === "number") {
        const request = this.pending.get(message.id);
        if (!request) return;
        this.pending.delete(message.id);
        if (message.error) {
          request.reject(new Error(message.error.message ?? "CDP error"));
        } else {
          request.resolve(message.result);
        }
        return;
      }

      if (message.method === "Runtime.exceptionThrown") {
        const params = message.params as { exceptionDetails?: { text?: string } } | undefined;
        const text = params?.exceptionDetails?.text;
        if (text) this.exceptions.push(text);
      }

      if (message.method === "Network.responseReceived") {
        const params = message.params as
          | {
              type?: string;
              response?: { url?: string; status?: number };
            }
          | undefined;
        const url = params?.response?.url;
        const status = params?.response?.status;
        if (url && typeof status === "number") {
          this.responses.push({ url, status, type: params?.type ?? "" });
        }
      }
    };
  }

  static async connect(url: string): Promise<CdpClient> {
    const ws = new WebSocket(url);
    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("CDP websocket timeout")), 5000);
      ws.onopen = () => {
        clearTimeout(timeout);
        resolve();
      };
      ws.onerror = () => {
        clearTimeout(timeout);
        reject(new Error("CDP websocket connection failed"));
      };
    });
    return new CdpClient(ws);
  }

  async send(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
    const id = ++this.seq;
    const promise = new Promise<unknown>((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
    this.ws.send(JSON.stringify({ id, method, params }));
    return promise;
  }

  close(): void {
    this.ws.close();
  }
}

async function waitForDocumentReady(client: CdpClient, timeoutMs = 12000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const result = (await client.send("Runtime.evaluate", {
      expression: "document.readyState",
      returnByValue: true,
    })) as { result?: { value?: string } };
    if (result.result?.value === "complete") return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Document did not reach readyState=complete");
}

async function observeRoute(
  chromePort: number,
  path: string,
  viewport: Viewport,
): Promise<Observation> {
  const targetUrl = `https://bmbd.ca${path}`;
  const target = await fetch(
    `http://127.0.0.1:${chromePort}/json/new?${encodeURIComponent(targetUrl)}`,
    { method: "PUT", signal: AbortSignal.timeout(3000) },
  );
  if (!target.ok) {
    throw new Error(`Unable to create Chrome target: HTTP ${target.status}`);
  }
  const targetInfo = (await target.json()) as {
    webSocketDebuggerUrl?: string;
  };
  if (!targetInfo.webSocketDebuggerUrl) {
    throw new Error("Chrome target websocket missing");
  }

  const client = await CdpClient.connect(targetInfo.webSocketDebuggerUrl);
  try {
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Network.enable");
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: true,
      screenWidth: viewport.width,
      screenHeight: viewport.height,
    });
    await client.send("Emulation.setLocaleOverride", { locale: "fr-CA" });
    await client.send("Network.setUserAgentOverride", {
      userAgent:
        "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Mobile Safari/537.36",
      acceptLanguage: "fr-CA,fr;q=0.9,en;q=0.8",
      platform: "Android",
    });
    await client.send("Page.navigate", { url: targetUrl });
    await waitForDocumentReady(client);

    const evaluated = (await client.send("Runtime.evaluate", {
      expression: `(() => {
        const labels = [...document.querySelectorAll("button,a")]
          .map((node) => (node.textContent || "").trim())
          .filter((label) => ["FR", "EN", "ES"].includes(label));
        return {
          width: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          title: document.title,
          lang: document.documentElement.lang || "",
          hasViewportMeta: Boolean(document.querySelector('meta[name="viewport"]')),
          languageControls: [...new Set(labels)],
        };
      })()`,
      returnByValue: true,
    })) as { result?: { value?: PageMetrics } };

    const value = evaluated.result?.value;
    if (!value) throw new Error("Mobile observation result missing");

    const documentResponse = [...client.responses]
      .reverse()
      .find((response) => response.type === "Document" && response.url.startsWith(targetUrl));

    return {
      path,
      viewport,
      status: documentResponse?.status ?? null,
      ...value,
      exceptions: [...client.exceptions],
    };
  } finally {
    client.close();
  }
}

describe("BMBD public mobile viewport observation", () => {
  it("checks 360x800 and 390x844 without clicks, checkout submission, login, or payment", async () => {
    const chrome = findChrome();
    if (!chrome) {
      console.log(
        "BMBD_MOBILE_PUBLIC_PROOF",
        JSON.stringify({
          available: false,
          reason: "Chrome binary not present on runner",
        }),
      );
      expect(chrome).toBeNull();
      return;
    }

    const userDataDir = await mkdtemp(join(tmpdir(), "bmbd-mobile-proof-"));
    const port = await getAvailablePort();
    let chromeProcess: ChildProcess | null = null;
    try {
      chromeProcess = spawn(
        chrome,
        [
          "--headless=new",
          "--no-sandbox",
          "--disable-gpu",
          `--remote-debugging-port=${port}`,
          `--user-data-dir=${userDataDir}`,
          "about:blank",
        ],
        { stdio: "ignore", detached: true },
      );

      await waitForJson<{ webSocketDebuggerUrl?: string }>(`http://127.0.0.1:${port}/json/version`);

      const observations: Observation[] = [];
      for (const viewport of viewports) {
        for (const path of routes) {
          observations.push(await observeRoute(port, path, viewport));
        }
      }

      console.log("BMBD_MOBILE_PUBLIC_PROOF", JSON.stringify({ available: true, observations }));

      expect(observations).toHaveLength(viewports.length * routes.length);
      for (const observation of observations) {
        expect(observation.status).toBe(200);
        expect(observation.width).toBe(observation.viewport.width);
        expect(observation.overflow).toBe(false);
        expect(observation.hasViewportMeta).toBe(true);
        expect(observation.title).toMatch(/Bin Molle|BMBD/i);
        expect(observation.exceptions).toEqual([]);
        if (observation.path !== "/checkout") {
          expect(observation.languageControls).toEqual(expect.arrayContaining(["FR", "EN", "ES"]));
        }
      }
    } finally {
      if (chromeProcess?.pid) {
        // Chrome launches renderer/utility children. Kill its detached process group,
        // not only the browser parent, before removing the temporary profile.
        try {
          process.kill(-chromeProcess.pid, "SIGTERM");
        } catch {
          // The process group may already have exited.
        }
        if (chromeProcess.exitCode === null) {
          await Promise.race([
            new Promise<void>((resolve) => chromeProcess?.once("exit", () => resolve())),
            new Promise<void>((resolve) => setTimeout(resolve, 3000)),
          ]);
        }
        if (chromeProcess.exitCode === null) {
          try {
            process.kill(-chromeProcess.pid, "SIGKILL");
          } catch {
            // The process group may already have exited.
          }
          await Promise.race([
            new Promise<void>((resolve) => chromeProcess?.once("exit", () => resolve())),
            new Promise<void>((resolve) => setTimeout(resolve, 3000)),
          ]);
        }
      }
      await rm(userDataDir, { recursive: true, force: true, maxRetries: 10, retryDelay: 250 });
    }
  }, 90000);
});
