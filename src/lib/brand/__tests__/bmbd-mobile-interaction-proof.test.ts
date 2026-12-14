import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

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

type Catalog = {
  items: Array<{
    id: string;
    orderable: boolean;
    modifierGroups: unknown[];
  }>;
  checkout: {
    onlineOrdering: boolean;
    card: boolean;
    interac: boolean;
  };
};

type ClickPoint = { x: number; y: number } | null;
type CartState = {
  cartCount: number;
  itemId?: string;
  quantity?: number;
  continueCount: number;
};
type CheckoutState = {
  path: string;
  unavailable: boolean;
  statusText: string;
  cartCount: number;
  itemId?: string;
  finalButtonPresent: boolean;
  width: number;
  scrollWidth: number;
};
type NetworkEntry = { url: string; method: string };

function findChrome(): string | null {
  for (const candidate of [
    "google-chrome",
    "google-chrome-stable",
    "chromium",
    "chromium-browser",
  ]) {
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
      const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
      if (response.ok) return (await response.json()) as T;
    } catch (error) {
      lastError = error;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Chrome DevTools did not become ready: " + String(lastError ?? "timeout"));
}

class CdpClient {
  private seq = 0;
  private readonly pending = new Map<number, PendingRequest>();
  readonly exceptions: string[] = [];
  readonly requests: NetworkEntry[] = [];
  readonly blockedPosts: NetworkEntry[] = [];

  private constructor(private readonly ws: WebSocket) {
    ws.onmessage = (event) => {
      const message = JSON.parse(String(event.data)) as CdpMessage;
      if (typeof message.id === "number") {
        const request = this.pending.get(message.id);
        if (!request) return;
        this.pending.delete(message.id);
        if (message.error) request.reject(new Error(message.error.message ?? "CDP error"));
        else request.resolve(message.result);
        return;
      }

      if (message.method === "Runtime.exceptionThrown") {
        const params = message.params as { exceptionDetails?: { text?: string } } | undefined;
        if (params?.exceptionDetails?.text) {
          this.exceptions.push(params.exceptionDetails.text);
        }
      }

      if (message.method === "Network.requestWillBeSent") {
        const params = message.params as
          | {
              request?: { url?: string; method?: string };
            }
          | undefined;
        const url = params?.request?.url;
        const method = params?.request?.method ?? "GET";
        if (url) this.requests.push({ url, method });
      }

      if (message.method === "Fetch.requestPaused") {
        const params = message.params as
          | {
              requestId?: string;
              request?: { url?: string; method?: string };
            }
          | undefined;
        const requestId = params?.requestId;
        const url = params?.request?.url ?? "";
        const method = (params?.request?.method ?? "GET").toUpperCase();
        if (!requestId) return;

        if (method === "POST") {
          this.blockedPosts.push({ url, method });
          void this.send("Fetch.failRequest", {
            requestId,
            errorReason: "BlockedByClient",
          }).catch(() => undefined);
        } else {
          void this.send("Fetch.continueRequest", { requestId }).catch(() => undefined);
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

async function evaluateValue<T>(client: CdpClient, expression: string): Promise<T> {
  const response = (await client.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  })) as {
    result?: { value?: T };
    exceptionDetails?: { text?: string };
  };
  if (response.exceptionDetails) {
    throw new Error(response.exceptionDetails.text ?? "Page evaluation failed");
  }
  if (!response.result || !("value" in response.result)) {
    throw new Error("Page evaluation returned no value");
  }
  return response.result.value as T;
}

async function waitForValue<T>(
  client: CdpClient,
  expression: string,
  predicate: (value: T) => boolean,
  timeoutMs = 15000,
): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  let lastValue: T | undefined;
  while (Date.now() < deadline) {
    lastValue = await evaluateValue<T>(client, expression);
    if (predicate(lastValue)) return lastValue;
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error("Timed out waiting for page state: " + JSON.stringify(lastValue));
}

async function waitForDevToolsPort(
  userDataDir: string,
  chromeProcess: ChildProcess,
  timeoutMs = 20000,
): Promise<number> {
  const portFile = join(userDataDir, "DevToolsActivePort");
  const deadline = Date.now() + timeoutMs;
  let lastError: unknown;
  while (Date.now() < deadline) {
    try {
      const contents = await readFile(portFile, "utf8");
      const port = Number(contents.split(/\r?\n/)[0]);
      if (Number.isInteger(port) && port > 0) return port;
    } catch (error) {
      lastError = error;
    }
    if (chromeProcess.exitCode !== null || chromeProcess.signalCode !== null) {
      throw new Error(
        "Chrome exited before DevTools startup: code=" +
          String(chromeProcess.exitCode) +
          " signal=" +
          String(chromeProcess.signalCode) +
          " last=" +
          String(lastError),
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Chrome DevTools port file missing: " + String(lastError ?? "timeout"));
}

async function waitForDocumentReady(client: CdpClient, timeoutMs = 15000): Promise<void> {
  await waitForValue(client, "document.readyState", (value) => value === "complete", timeoutMs);
}

async function tap(client: CdpClient, expression: string): Promise<void> {
  const point = await evaluateValue<ClickPoint>(client, expression);
  expect(point).not.toBeNull();
  if (!point) throw new Error("Unable to locate a visible mobile tap target");
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [
      {
        x: point.x,
        y: point.y,
        id: 1,
        radiusX: 4,
        radiusY: 4,
        force: 1,
      },
    ],
  });
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}

describe("BMBD public mobile interaction proof", () => {
  it("adds Pepsi to an isolated local cart and reaches checkout without any POST or order", async () => {
    const catalogResponse = await fetch("https://bmbd.ca/api/mobile/v1/catalog", {
      method: "GET",
      redirect: "manual",
      credentials: "omit",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    expect(catalogResponse.status).toBe(200);
    const catalog = (await catalogResponse.json()) as Catalog;
    const pepsi = catalog.items.find((item) => item.id === "pepsi");
    expect(pepsi?.orderable).toBe(true);
    expect(pepsi?.modifierGroups).toHaveLength(0);
    expect(catalog.checkout).toMatchObject({
      onlineOrdering: false,
      card: false,
      interac: false,
    });

    const chrome = findChrome();
    expect(
      chrome,
      "A Chrome binary is required for the live mobile interaction proof",
    ).not.toBeNull();
    if (!chrome) throw new Error("Chrome binary not present on runner");

    const userDataDir = await mkdtemp(join(tmpdir(), "bmbd-mobile-interaction-"));
    let chromeStderr = "";
    let chromeProcess: ChildProcess | null = null;
    let client: CdpClient | null = null;

    try {
      chromeProcess = spawn(
        chrome,
        [
          "--headless=new",
          "--no-sandbox",
          "--disable-gpu",
          "--remote-allow-origins=*",
          "--disable-dev-shm-usage",
          "--remote-debugging-port=0",
          "--user-data-dir=" + userDataDir,
          "about:blank",
        ],
        { stdio: ["ignore", "ignore", "pipe"] },
      );
      chromeProcess.stderr?.setEncoding("utf8");
      chromeProcess.stderr?.on("data", (chunk: string) => {
        chromeStderr += chunk;
      });

      const port = await waitForDevToolsPort(userDataDir, chromeProcess);
      try {
        await waitForJson<{ webSocketDebuggerUrl?: string }>(
          "http://127.0.0.1:" + port + "/json/version",
        );
      } catch (error) {
        throw new Error(String(error) + "; chrome stderr=" + chromeStderr.slice(-4000));
      }
      const targetResponse = await fetch("http://127.0.0.1:" + port + "/json/new?about:blank", {
        method: "PUT",
        signal: AbortSignal.timeout(3000),
      });
      expect(targetResponse.status).toBe(200);
      const target = (await targetResponse.json()) as { webSocketDebuggerUrl?: string };
      expect(target.webSocketDebuggerUrl).toBeTruthy();
      if (!target.webSocketDebuggerUrl) throw new Error("Chrome target websocket missing");

      client = await CdpClient.connect(target.webSocketDebuggerUrl);
      await client.send("Page.enable");
      await client.send("Runtime.enable");
      await client.send("Network.enable");
      await client.send("Fetch.enable", {
        patterns: [{ urlPattern: "*", requestStage: "Request" }],
      });
      await client.send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true,
        screenWidth: 390,
        screenHeight: 844,
      });
      await client.send("Emulation.setTouchEmulationEnabled", {
        enabled: true,
        maxTouchPoints: 1,
      });
      await client.send("Emulation.setLocaleOverride", { locale: "fr-CA" });
      await client.send("Network.setUserAgentOverride", {
        userAgent:
          "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Mobile Safari/537.36",
        acceptLanguage: "fr-CA,fr;q=0.9,en;q=0.8",
        platform: "Android",
      });
      await client.send("Page.navigate", { url: "https://bmbd.ca/order" });
      await waitForDocumentReady(client);
      await waitForValue(
        client,
        "document.querySelectorAll('button').length > 0 && document.documentElement.lang === 'fr-CA'",
        (ready) => ready === true,
      );

      const categoryPoint =
        "(() => { const matches = [...document.querySelectorAll('button')].filter((button) => button.textContent?.trim() === 'Breuvages'); if (matches.length !== 1) return null; const element = matches[0]; element.scrollIntoView({ block: 'center', behavior: 'instant' }); const rect = element.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, categoryPoint);
      await waitForValue(
        client,
        "(() => [...document.querySelectorAll('button')].some((button) => button.textContent?.trim() === 'Breuvages' && button.getAttribute('aria-pressed') === 'true'))()",
        (selected) => selected === true,
      );

      const productPoint =
        "(() => { const matches = [...document.querySelectorAll('ul.mt-3.grid button.food-motion')].filter((button) => { const text = button.textContent || ''; return text.includes('Pepsi') && !text.includes('Diet Pepsi'); }); if (matches.length !== 1) return null; const element = matches[0]; element.scrollIntoView({ block: 'center', behavior: 'instant' }); const rect = element.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, productPoint);
      await waitForValue(
        client,
        "Boolean([...document.querySelectorAll('[role=\"dialog\"]')].find((dialog) => dialog.getAttribute('aria-label') === 'Pepsi'))",
        (opened) => opened === true,
      );

      const addPoint =
        "(() => { const dialog = [...document.querySelectorAll('[role=\"dialog\"]')].find((node) => node.getAttribute('aria-label') === 'Pepsi'); if (!dialog) return null; const buttons = [...dialog.querySelectorAll('button')].filter((button) => (button.textContent || '').includes('Ajouter à la commande')); if (buttons.length !== 1 || buttons[0].disabled || buttons[0].getAttribute('aria-disabled') === 'true') return null; const rect = buttons[0].getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, addPoint);

      const cartState = await waitForValue<CartState>(
        client,
        "(() => { const raw = localStorage.getItem('ppp.session.v1'); if (!raw) return { cartCount: 0, continueCount: 0 }; const session = JSON.parse(raw); const cart = Array.isArray(session.cart) ? session.cart : []; const continueCount = [...document.querySelectorAll('button')].filter((button) => button.textContent?.trim() === 'Continuer').length; return { cartCount: cart.length, itemId: cart[0]?.itemId, quantity: cart[0]?.quantity, continueCount }; })()",
        (value) => value.cartCount === 1 && value.itemId === "pepsi" && value.continueCount === 1,
      );

      const continuePoint =
        "(() => { const matches = [...document.querySelectorAll('button')].filter((button) => button.textContent?.trim() === 'Continuer'); if (matches.length !== 1) return null; const element = matches[0]; const rect = element.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, continuePoint);

      const checkoutState = await waitForValue<CheckoutState | null>(
        client,
        "(() => { if (window.location.pathname !== '/checkout') return null; const statusText = [...document.querySelectorAll('[role=\"status\"]')].map((node) => node.textContent || '').join(' '); const raw = localStorage.getItem('ppp.session.v1'); const session = raw ? JSON.parse(raw) : {}; const cart = Array.isArray(session.cart) ? session.cart : []; const finalButtonPresent = [...document.querySelectorAll('main button')].some((button) => /^Commander\\s*·/.test((button.textContent || '').trim())); return { path: window.location.pathname, unavailable: statusText.includes('La caisse en ligne est indisponible'), statusText, cartCount: cart.length, itemId: cart[0]?.itemId, finalButtonPresent, width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth }; })()",
        (value) => Boolean(value && value.path === "/checkout" && value.unavailable),
      );
      expect(checkoutState).not.toBeNull();
      if (!checkoutState) throw new Error("Checkout unavailable state was not rendered");

      await new Promise((resolve) => setTimeout(resolve, 300));
      const postRequests = client.requests.filter(
        (request) => request.method.toUpperCase() === "POST",
      );

      console.log(
        "BMBD_MOBILE_INTERACTION_PROOF",
        JSON.stringify({
          host: "bmbd.ca",
          viewport: { width: 390, height: 844 },
          category: "Breuvages",
          item: "Pepsi",
          itemId: "pepsi",
          catalogOrderable: pepsi?.orderable,
          modifierGroups: pepsi?.modifierGroups.length,
          checkoutFlags: catalog.checkout,
          cartState,
          checkoutState,
          blockedPosts: client.blockedPosts,
          postRequests,
          exceptions: client.exceptions,
        }),
      );

      expect(cartState.cartCount).toBe(1);
      expect(cartState.itemId).toBe("pepsi");
      expect(checkoutState.cartCount).toBe(1);
      expect(checkoutState.itemId).toBe("pepsi");
      expect(checkoutState.finalButtonPresent).toBe(false);
      expect(checkoutState.width).toBe(390);
      expect(checkoutState.scrollWidth).toBeLessThanOrEqual(391);
      expect(client.blockedPosts).toEqual([]);
      expect(postRequests).toEqual([]);
      expect(client.exceptions).toEqual([]);
    } finally {
      client?.close();
      const chromeChild = chromeProcess;
      if (chromeChild && chromeChild.exitCode === null && chromeChild.signalCode === null) {
        const exited = new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, 2000);
          chromeChild.once("exit", () => {
            clearTimeout(timer);
            resolve();
          });
        });
        chromeChild.kill("SIGTERM");
        await exited;
        if (chromeChild.exitCode === null && chromeChild.signalCode === null) {
          chromeChild.kill("SIGKILL");
        }
      }
      await rm(userDataDir, {
        recursive: true,
        force: true,
        maxRetries: 3,
        retryDelay: 100,
      });
    }
  }, 90000);
});
