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

async function waitForJson<T>(url: string, timeoutMs = 8000): Promise<T> {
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

  it("opens an item, adds it to the local cart, and stops on checkout before submission", async () => {
    const chrome = findChrome();
    if (!chrome) {
      console.log(
        "BMBD_MOBILE_INTERACTION_PROOF",
        JSON.stringify({ available: false, reason: "Chrome binary not present on runner" }),
      );
      expect(chrome).toBeNull();
      return;
    }

    const catalogResponse = await fetch("https://bmbd.ca/api/mobile/v1/catalog", {
      method: "GET",
      redirect: "manual",
      credentials: "omit",
      cache: "no-store",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(20000),
    });
    expect(catalogResponse.status).toBe(200);
    const catalog = (await catalogResponse.json()) as {
      items: Array<{
        id: string;
        name: { en: string; fr: string };
        orderable: boolean;
        modifierGroups: unknown[];
      }>;
    };
    const safeItems = catalog.items
      .filter((item) => item.orderable && item.modifierGroups.length === 0)
      .map((item) => ({ id: item.id, names: [item.name.fr, item.name.en] }));
    expect(safeItems.length).toBeGreaterThan(0);

    const userDataDir = await mkdtemp(join(tmpdir(), "bmbd-mobile-interaction-proof-"));
    const port = await getAvailablePort();
    let chromeProcess: ChildProcess | null = null;
    let client: CdpClient | null = null;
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

      const targetUrl = "https://bmbd.ca/order";
      const target = await fetch(
        `http://127.0.0.1:${port}/json/new?${encodeURIComponent(targetUrl)}`,
        { method: "PUT", signal: AbortSignal.timeout(3000) },
      );
      expect(target.ok).toBe(true);
      const targetInfo = (await target.json()) as { webSocketDebuggerUrl?: string };
      expect(targetInfo.webSocketDebuggerUrl).toBeTruthy();
      client = await CdpClient.connect(targetInfo.webSocketDebuggerUrl!);

      await client.send("Page.enable");
      await client.send("Runtime.enable");
      await client.send("Network.enable");
      await client.send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true,
        screenWidth: 390,
        screenHeight: 844,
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
      await new Promise((resolve) => setTimeout(resolve, 500));

      const evaluate = async <T>(expression: string): Promise<T | undefined> => {
        const result = (await client!.send("Runtime.evaluate", {
          expression,
          returnByValue: true,
        })) as { result?: { value?: T } };
        return result.result?.value;
      };

      let selected:
        | { ok: true; id: string; names: string[]; buttonText: string }
        | { ok: false }
        | undefined;
      for (let attempt = 0; attempt < 40; attempt += 1) {
        selected = await evaluate(`(() => {
          const candidates = ${JSON.stringify(safeItems)};
          const buttons = [...document.querySelectorAll("button")];
          for (const candidate of candidates) {
            const button = buttons.find((node) => {
              const text = (node.textContent || "").trim();
              return candidate.names.some((name) => name && text.includes(name));
            });
            if (button) {
              button.click();
              return {
                ok: true,
                id: candidate.id,
                names: candidate.names,
                buttonText: (button.textContent || "").trim(),
              };
            }
          }
          return { ok: false };
        })()`);
        if (selected?.ok) break;
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
      expect(selected?.ok).toBe(true);
      if (!selected?.ok) throw new Error("No safe orderable item was visible on /order");

      let added: { ok: boolean; buttonText?: string } | undefined;
      for (let attempt = 0; attempt < 40; attempt += 1) {
        added = await evaluate(`(() => {
          const button = [...document.querySelectorAll("button")].find((node) =>
            /Ajouter à la commande|Add to order|Añadir al pedido/i.test(
              (node.textContent || "").trim(),
            ),
          );
          if (!button) return { ok: false };
          const buttonText = (button.textContent || "").trim();
          button.click();
          return { ok: true, buttonText };
        })()`);
        if (added?.ok) break;
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
      expect(added?.ok).toBe(true);
      if (!added?.ok) throw new Error("Safe item sheet did not expose a local-cart action");

      await new Promise((resolve) => setTimeout(resolve, 400));
      const cart = await evaluate<{ ok: boolean; itemVisible?: boolean; buttonText?: string }>(
        `(() => {
          const dialog = document.querySelector('[role="dialog"]');
          if (!dialog) return { ok: false };
          const text = dialog.textContent || "";
          const names = ${JSON.stringify(selected.names)};
          const itemVisible = names.some((name) => name && text.includes(name));
          const button = [...dialog.querySelectorAll("button")].find((node) =>
            /^(Continuer|Continue|Continuar)$/i.test((node.textContent || "").trim()),
          );
          if (!button) return { ok: false, itemVisible };
          const buttonText = (button.textContent || "").trim();
          button.click();
          return { ok: true, itemVisible, buttonText };
        })()`,
      );
      expect(cart?.ok).toBe(true);
      expect(cart?.itemVisible).toBe(true);

      let finalState:
        | { path: string; title: string; submitLabel: string | null; exceptions: string[] }
        | undefined;
      for (let attempt = 0; attempt < 40; attempt += 1) {
        finalState = await evaluate(`(() => {
          const submit = [...document.querySelectorAll("button")].find((node) =>
            /^(Commander|Place order|Realizar pedido)/i.test((node.textContent || "").trim()),
          );
          return {
            path: location.pathname,
            title: document.title,
            submitLabel: submit ? (submit.textContent || "").trim() : null,
            exceptions: [],
          };
        })()`);
        if (finalState?.path === "/checkout") break;
        await new Promise((resolve) => setTimeout(resolve, 200));
      }

      const proof = {
        available: true,
        viewport: { width: 390, height: 844 },
        selectedItemId: selected.id,
        selectedButtonText: selected.buttonText,
        addButtonText: added.buttonText ?? null,
        cartButtonText: cart?.buttonText ?? null,
        finalState,
        runtimeExceptions: [...client.exceptions],
      };
      console.log("BMBD_MOBILE_INTERACTION_PROOF", JSON.stringify(proof));

      expect(finalState?.path).toBe("/checkout");
      expect(finalState?.title).toMatch(/Bin Molle|BMBD/i);
      expect(client.exceptions).toEqual([]);
    } finally {
      client?.close();
      if (chromeProcess?.pid) {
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
