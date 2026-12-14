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
type NetworkResponse = { url: string; status: number; type: string };
type DialogKeyboardState = {
  ariaModal: string | null;
  activeInside: boolean;
  bodyOverflow: string;
  focusableCount: number;
};
type MobileLayoutObservation = {
  path: string;
  expectedWidth: number;
  expectedHeight: number;
  status: number;
  width: number;
  height: number;
  scrollWidth: number;
  bodyScrollWidth: number;
  visualViewportWidth: number | null;
  viewportMeta: string;
  lang: string;
};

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
  readonly responses: NetworkResponse[] = [];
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

async function waitForDocumentResponse(
  client: CdpClient,
  path: string,
  startIndex: number,
  timeoutMs = 15000,
): Promise<NetworkResponse> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const response = client.responses
      .slice(startIndex)
      .reverse()
      .find((entry) => {
        if (entry.type !== "Document") return false;
        try {
          return new URL(entry.url).pathname === path;
        } catch {
          return false;
        }
      });
    if (response) return response;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Timed out waiting for document response: " + path);
}

async function setInputValue(client: CdpClient, ariaLabel: string, value: string): Promise<void> {
  const expression =
    "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === " +
    JSON.stringify(ariaLabel) +
    "); if (!input) return false; const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set; if (!setter) return false; setter.call(input, " +
    JSON.stringify(value) +
    "); input.dispatchEvent(new Event('input', { bubbles: true })); return input.value === " +
    JSON.stringify(value) +
    "; })()";
  expect(await evaluateValue<boolean>(client, expression)).toBe(true);
}

async function pressKey(client: CdpClient, key: "Escape" | "Tab", shiftKey = false): Promise<void> {
  const keyCode = key === "Escape" ? 27 : 9;
  const params = {
    key,
    code: key,
    windowsVirtualKeyCode: keyCode,
    nativeVirtualKeyCode: keyCode,
    modifiers: shiftKey ? 8 : 0,
  };
  await client.send("Input.dispatchKeyEvent", { type: "keyDown", ...params });
  await client.send("Input.dispatchKeyEvent", { type: "keyUp", ...params });
}

async function verifyDialogKeyboard(client: CdpClient, label: string): Promise<void> {
  const labelLiteral = JSON.stringify(label);
  const focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const dialogStateExpression = `(() => {
    const dialog = [...document.querySelectorAll('[role="dialog"]')].find(
      (node) => node.getAttribute("aria-label") === ${labelLiteral},
    );
    if (!dialog) return null;
    const nodes = [...dialog.querySelectorAll(${JSON.stringify(focusableSelector)})].filter(
      (element) => !element.closest("[hidden], [inert]") && element.getAttribute("aria-hidden") !== "true",
    );
    return {
      ariaModal: dialog.getAttribute("aria-modal"),
      activeInside: dialog.contains(document.activeElement),
      bodyOverflow: document.body.style.overflow,
      focusableCount: nodes.length,
    };
  })()`;
  const state = await waitForValue<DialogKeyboardState | null>(
    client,
    dialogStateExpression,
    (value) => Boolean(value),
  );
  expect(state).not.toBeNull();
  if (!state) throw new Error("Dialog did not open: " + label);
  expect(state.ariaModal).toBe("true");
  expect(state.activeInside).toBe(true);
  expect(state.bodyOverflow).toBe("hidden");
  expect(state.focusableCount).toBeGreaterThan(1);

  const focusLastExpression = `(() => {
    const dialog = [...document.querySelectorAll('[role="dialog"]')].find(
      (node) => node.getAttribute("aria-label") === ${labelLiteral},
    );
    if (!dialog) return false;
    const nodes = [...dialog.querySelectorAll(${JSON.stringify(focusableSelector)})].filter(
      (element) => !element.closest("[hidden], [inert]") && element.getAttribute("aria-hidden") !== "true",
    );
    if (nodes.length < 2) return false;
    nodes[nodes.length - 1].focus();
    return document.activeElement === nodes[nodes.length - 1];
  })()`;
  expect(await evaluateValue<boolean>(client, focusLastExpression)).toBe(true);
  await pressKey(client, "Tab");
  const firstFocusedExpression = `(() => {
    const dialog = [...document.querySelectorAll('[role="dialog"]')].find(
      (node) => node.getAttribute("aria-label") === ${labelLiteral},
    );
    if (!dialog) return false;
    const nodes = [...dialog.querySelectorAll(${JSON.stringify(focusableSelector)})].filter(
      (element) => !element.closest("[hidden], [inert]") && element.getAttribute("aria-hidden") !== "true",
    );
    return nodes.length > 1 && document.activeElement === nodes[0];
  })()`;
  await waitForValue(client, firstFocusedExpression, (value) => value === true);

  await pressKey(client, "Tab", true);
  const lastFocusedExpression = `(() => {
    const dialog = [...document.querySelectorAll('[role="dialog"]')].find(
      (node) => node.getAttribute("aria-label") === ${labelLiteral},
    );
    if (!dialog) return false;
    const nodes = [...dialog.querySelectorAll(${JSON.stringify(focusableSelector)})].filter(
      (element) => !element.closest("[hidden], [inert]") && element.getAttribute("aria-hidden") !== "true",
    );
    return nodes.length > 1 && document.activeElement === nodes[nodes.length - 1];
  })()`;
  await waitForValue(client, lastFocusedExpression, (value) => value === true);

  await pressKey(client, "Escape");
  const closedExpression = `!([...document.querySelectorAll('[role="dialog"]')].some(
    (node) => node.getAttribute("aria-label") === ${labelLiteral},
  ))`;
  await waitForValue(client, closedExpression, (value) => value === true);
  const restoredOverflow = await evaluateValue<string>(client, "document.body.style.overflow");
  expect(restoredOverflow).not.toBe("hidden");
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
      await client.send("Network.setCacheDisabled", { cacheDisabled: true });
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
      const viewportMatrix = [
        { width: 320, height: 568 },
        { width: 430, height: 932 },
        { width: 844, height: 390 },
      ];
      const mobileRoutes = ["/", "/menu", "/order", "/checkout"];
      const layoutObservations: MobileLayoutObservation[] = [];

      for (const viewport of viewportMatrix) {
        await client.send("Emulation.setDeviceMetricsOverride", {
          width: viewport.width,
          height: viewport.height,
          deviceScaleFactor: 1,
          mobile: true,
          screenWidth: viewport.width,
          screenHeight: viewport.height,
        });

        for (const path of mobileRoutes) {
          const responseStart = client.responses.length;
          await client.send("Page.navigate", { url: "https://bmbd.ca" + path });
          await waitForValue(
            client,
            "window.location.pathname === " +
              JSON.stringify(path) +
              " && document.readyState === 'complete' && Boolean(document.body && document.body.innerText.trim().length > 40)",
            (ready) => ready === true,
            20000,
          );
          const response = await waitForDocumentResponse(client, path, responseStart);
          const layout = await evaluateValue<
            Omit<MobileLayoutObservation, "path" | "expectedWidth" | "expectedHeight" | "status">
          >(
            client,
            "(() => ({ width: window.innerWidth, height: window.innerHeight, scrollWidth: document.documentElement.scrollWidth, bodyScrollWidth: document.body.scrollWidth, visualViewportWidth: window.visualViewport?.width ?? null, viewportMeta: document.querySelector('meta[name=\"viewport\"]')?.getAttribute('content') ?? '', lang: document.documentElement.lang }))()",
          );
          layoutObservations.push({
            path,
            expectedWidth: viewport.width,
            expectedHeight: viewport.height,
            status: response.status,
            ...layout,
          });
        }
      }

      console.log("BMBD_MOBILE_VIEWPORT_MATRIX_PROOF", JSON.stringify(layoutObservations));
      expect(layoutObservations).toHaveLength(viewportMatrix.length * mobileRoutes.length);
      for (const observation of layoutObservations) {
        expect(observation.status).toBe(200);
        expect(observation.width).toBe(observation.expectedWidth);
        expect(observation.height).toBe(observation.expectedHeight);
        expect(observation.scrollWidth).toBeLessThanOrEqual(observation.expectedWidth + 1);
        expect(observation.bodyScrollWidth).toBeLessThanOrEqual(observation.expectedWidth + 1);
        expect(observation.visualViewportWidth).not.toBeNull();
        expect(observation.viewportMeta).toMatch(/width=device-width/i);
        expect(observation.lang).toBe("fr-CA");
      }

      await client.send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true,
        screenWidth: 390,
        screenHeight: 844,
      });
      await client.send("Page.navigate", { url: "https://bmbd.ca/order" });
      await waitForDocumentReady(client);
      await waitForValue(
        client,
        "document.querySelectorAll('button').length > 0 && document.documentElement.lang === 'fr-CA'",
        (ready) => ready === true,
      );

      const openMobileMenuPoint =
        "(() => { const button = [...document.querySelectorAll('header button')].find((node) => node.getAttribute('aria-expanded') === 'false'); if (!button) return null; const rect = button.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, openMobileMenuPoint);
      await waitForValue(
        client,
        "Boolean([...document.querySelectorAll('header nav button')].find((button) => button.textContent?.trim() === 'English'))",
        (opened) => opened === true,
      );

      const mobileClient = client;
      if (!mobileClient) throw new Error("Mobile browser client missing before menu test");

      const languageFailures: string[] = [];
      const accessibilityFailures: string[] = [];
      const menuFailures: string[] = [];
      const languageButtonPoint = (label: string) =>
        "(() => { const matches = [...document.querySelectorAll('header nav button')].filter((button) => button.textContent?.trim() === " +
        JSON.stringify(label) +
        "); if (matches.length !== 1) return null; matches[0].scrollIntoView({ block: 'center', behavior: 'instant' }); const rect = matches[0].getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";

      const cartPanelOpenExpression = `Boolean(document.querySelector('aside[role="dialog"][aria-label="Votre commande"]'))`;
      const closeCartPanelPoint = `(() => { const panel = document.querySelector('aside[role="dialog"][aria-label="Votre commande"]'); const button = panel?.querySelector('button[aria-label="Fermer"]'); if (!button) return null; const rect = button.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()`;
      const closeCartPanelIfOpen = async (language: string) => {
        const panelOpen = await evaluateValue<boolean>(mobileClient, cartPanelOpenExpression);
        if (!panelOpen) return false;
        await tap(mobileClient, closeCartPanelPoint);
        await waitForValue(
          mobileClient,
          `document.querySelector('aside[role="dialog"][aria-label="Votre commande"]') === null`,
          (closed) => closed === true,
        );
        console.log(
          "BMBD_MOBILE_CART_OVERLAY_RECOVERY",
          JSON.stringify({ language, panelClosed: true }),
        );
        return true;
      };

      const englishPoint = await evaluateValue<ClickPoint>(client, languageButtonPoint("English"));
      expect(englishPoint).not.toBeNull();
      if (!englishPoint) throw new Error("English language button point missing");
      const englishHitTest = await evaluateValue<{
        targetTag: string;
        targetText: string;
        targetClass: string;
        isLanguageButton: boolean;
        headerZIndex: string;
        targetZIndex: string;
      }>(
        client,
        "(() => { const target = document.elementFromPoint(" +
          englishPoint.x +
          ", " +
          englishPoint.y +
          "); const button = [...document.querySelectorAll('header nav button')].find((node) => node.textContent?.trim() === 'English'); return { targetTag: target?.tagName ?? '', targetText: target?.textContent?.trim().slice(0, 100) ?? '', targetClass: typeof target?.className === 'string' ? target.className : '', isLanguageButton: Boolean(button && (target === button || button.contains(target))), headerZIndex: getComputedStyle(document.querySelector('header')).zIndex, targetZIndex: target ? getComputedStyle(target).zIndex : '' }; })()",
      );
      console.log(
        "BMBD_MOBILE_LANGUAGE_HIT_TEST",
        JSON.stringify({ englishPoint, englishHitTest }),
      );

      await tap(client, languageButtonPoint("English"));
      await new Promise((resolve) => setTimeout(resolve, 500));
      const englishState = await evaluateValue<{
        lang: string;
        searchLabel: string;
        menuExpanded: string | null;
        selectedLanguage: string;
        languageButtons: Array<{ label: string; pressed: string | null }>;
      }>(
        client,
        "(() => { const buttons = [...document.querySelectorAll('header nav button')].filter((button) => ['English', 'Français', 'Español'].includes(button.textContent?.trim() ?? '')); const selected = buttons.find((button) => button.getAttribute('aria-pressed') === 'true'); return { lang: document.documentElement.lang, searchLabel: document.querySelector('input')?.getAttribute('aria-label') ?? '', menuExpanded: document.querySelector('header button[aria-expanded]')?.getAttribute('aria-expanded') ?? null, selectedLanguage: selected?.textContent?.trim() ?? '', languageButtons: buttons.map((button) => ({ label: button.textContent?.trim() ?? '', pressed: button.getAttribute('aria-pressed') })) }; })()",
      );
      console.log("BMBD_MOBILE_LANGUAGE_ENGLISH_DIAGNOSTIC", JSON.stringify(englishState));
      if (englishState.lang !== "en-CA" || englishState.searchLabel !== "Search the menu") {
        languageFailures.push("English language selection was intercepted or not applied");
      }
      await closeCartPanelIfOpen("English");

      await tap(client, languageButtonPoint("Español"));
      await new Promise((resolve) => setTimeout(resolve, 500));
      const spanishState = await evaluateValue<{ lang: string; searchLabel: string }>(
        client,
        "(() => ({ lang: document.documentElement.lang, searchLabel: document.querySelector('input')?.getAttribute('aria-label') ?? '' }))()",
      );

      if (spanishState.lang !== "es" || spanishState.searchLabel !== "Buscar en el menú") {
        languageFailures.push("Spanish language selection was intercepted or not applied");
      }
      await closeCartPanelIfOpen("Spanish");

      await tap(client, languageButtonPoint("Français"));
      await new Promise((resolve) => setTimeout(resolve, 500));
      const frenchState = await evaluateValue<{ lang: string; searchLabel: string }>(
        client,
        "(() => ({ lang: document.documentElement.lang, searchLabel: document.querySelector('input')?.getAttribute('aria-label') ?? '' }))()",
      );
      await closeCartPanelIfOpen("French");

      const closeMobileMenuPoint = `(() => { const button = document.querySelector("header button[aria-expanded='true']"); if (!button) return null; const rect = button.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()`;
      const closePoint = await evaluateValue<ClickPoint>(client, closeMobileMenuPoint);
      expect(closePoint).not.toBeNull();
      if (!closePoint) throw new Error("Mobile menu close button point missing");
      const closeHitTest = await evaluateValue<{
        targetTag: string;
        targetText: string;
        targetPath: string[];
        selectedLabel: string;
        hitButtonLabel: string;
        hitIsSelectedButton: boolean;
        candidates: Array<{ label: string; expanded: string; rect: string }>;
      }>(
        client,
        "(() => { const target = document.elementFromPoint(" +
          closePoint.x +
          ", " +
          closePoint.y +
          "); const button = document.querySelector('header button[aria-expanded=\\\"true\\\"]'); const hitButton = target?.closest('button'); const targetPath = []; let node = target; for (let i = 0; node && i < 5; i++, node = node.parentElement) targetPath.push(node.tagName + (node.getAttribute('aria-label') ? '[' + node.getAttribute('aria-label') + ']' : '') + (node.className && typeof node.className === 'string' ? '.' + node.className.split(' ').slice(0, 2).join('.') : '')); const candidates = [...document.querySelectorAll('button[aria-expanded]')].map((node) => { const rect = node.getBoundingClientRect(); return { label: node.getAttribute('aria-label') ?? node.textContent?.trim() ?? '', expanded: node.getAttribute('aria-expanded') ?? '', rect: [rect.x, rect.y, rect.width, rect.height].join(',') }; }); return { targetTag: target?.tagName ?? '', targetText: target?.textContent?.trim() ?? '', targetPath, selectedLabel: button?.getAttribute('aria-label') ?? '', hitButtonLabel: hitButton?.getAttribute('aria-label') ?? '', hitIsSelectedButton: Boolean(button && hitButton === button), candidates }; })()",
      );
      console.log("BMBD_MOBILE_MENU_CLOSE_HIT_TEST", JSON.stringify({ closePoint, closeHitTest }));
      if (!closeHitTest.hitIsSelectedButton) {
        menuFailures.push("Hamburger hit-test did not resolve to the expanded menu toggle");
      }
      if (closeHitTest.selectedLabel !== "Fermer le menu") {
        accessibilityFailures.push(
          "Expanded hamburger still exposes the open-menu accessible name",
        );
      }
      await tap(client, closeMobileMenuPoint);
      await new Promise((resolve) => setTimeout(resolve, 300));
      const menuClosed = await evaluateValue<boolean>(
        client,
        "(() => { const button = [...document.querySelectorAll('header button')].find((node) => node.hasAttribute('aria-expanded')); return button?.getAttribute('aria-expanded') === 'false'; })()",
      );
      if (!menuClosed) {
        menuFailures.push("Mobile menu did not close after hamburger touch");
        await client.send("Page.navigate", { url: "https://bmbd.ca/order" });
        await waitForValue(
          client,
          "window.location.pathname === '/order' && document.readyState === 'complete' && Boolean(document.querySelector('input'))",
          (ready) => ready === true,
          20000,
        );
      }

      if (frenchState.lang !== "fr-CA" || frenchState.searchLabel !== "Rechercher au menu") {
        languageFailures.push("French language selection was intercepted or not applied");
      }
      console.log(
        "BMBD_MOBILE_LANGUAGE_SWITCH_PROOF",
        JSON.stringify({
          englishState,
          spanishState,
          frenchState,
          languageFailures,
          accessibilityFailures,
          menuFailures,
        }),
      );

      const categoryPoint =
        "(() => { const matches = [...document.querySelectorAll('button')].filter((button) => button.textContent?.trim() === 'Breuvages'); if (matches.length !== 1) return null; const element = matches[0]; element.scrollIntoView({ block: 'center', behavior: 'instant' }); const rect = element.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, categoryPoint);
      await waitForValue(
        client,
        "(() => [...document.querySelectorAll('button')].some((button) => button.textContent?.trim() === 'Breuvages' && button.getAttribute('aria-pressed') === 'true'))()",
        (selected) => selected === true,
      );

      const searchFocused = await evaluateValue<boolean>(
        client,
        "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === 'Rechercher au menu'); if (!input) return false; input.focus(); return document.activeElement === input; })()",
      );
      expect(searchFocused).toBe(true);
      await setInputValue(client, "Rechercher au menu", "Pepsi");
      const pepsiSearchState = await waitForValue<{
        query: string;
        countText: string;
        itemNames: string[];
        emptyText: string;
      }>(
        client,
        "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === 'Rechercher au menu'); const itemNames = [...document.querySelectorAll('ul.mt-3.grid button.food-motion')].map((button) => button.textContent?.trim() ?? ''); const emptyText = [...document.querySelectorAll('main p')].map((node) => node.textContent?.trim() ?? '').find((value) => value.includes('Aucun résultat')) ?? ''; const count = [...document.querySelectorAll('main [role]')].find((node) => node.getAttribute('role') === 'status')?.textContent?.trim() ?? ''; return { query: input?.value ?? '', countText: count, itemNames, emptyText }; })()",
        (state) =>
          state.query === "Pepsi" &&
          state.itemNames.length > 0 &&
          state.itemNames.length < 193 &&
          state.itemNames[0]?.includes("Pepsi") === true,
      );
      expect(pepsiSearchState.itemNames.length).toBeGreaterThan(0);
      expect(pepsiSearchState.itemNames.length).toBeLessThan(193);
      expect(pepsiSearchState.itemNames[0] ?? "").toContain("Pepsi");

      const clearSearchPoint =
        "(() => { const button = [...document.querySelectorAll('button')].find((node) => node.getAttribute('aria-label') === 'Effacer'); if (!button) return null; button.scrollIntoView({ block: 'center', behavior: 'instant' }); const rect = button.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, clearSearchPoint);
      const clearedPepsiSearchState = await waitForValue(
        client,
        "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === 'Rechercher au menu'); const results = document.querySelectorAll('ul.mt-3.grid button.food-motion'); return Boolean(input && input.value === '' && results.length > 0); })()",
        (cleared) => cleared === true,
      );

      const searchFocusedAgain = await evaluateValue<boolean>(
        client,
        "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === 'Rechercher au menu'); if (!input) return false; input.focus(); return document.activeElement === input; })()",
      );
      expect(searchFocusedAgain).toBe(true);
      await setInputValue(client, "Rechercher au menu", "zzqxvquux");
      const emptySearchState = await waitForValue<{
        query: string;
        itemCount: number;
        hasEmptyMessage: boolean;
      }>(
        client,
        "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === 'Rechercher au menu'); const main = document.querySelector('main'); return { query: input?.value ?? '', itemCount: document.querySelectorAll('ul.mt-3.grid button.food-motion').length, hasEmptyMessage: main?.innerText.includes('Aucun résultat.') ?? false }; })()",
        (state) => state.query === "zzqxvquux" && state.itemCount === 0,
      );
      expect(emptySearchState.hasEmptyMessage).toBe(true);

      await tap(client, clearSearchPoint);
      const clearedSearchState = await waitForValue(
        client,
        "(() => { const input = [...document.querySelectorAll('input')].find((node) => node.getAttribute('aria-label') === 'Rechercher au menu'); const results = document.querySelectorAll('ul.mt-3.grid button.food-motion'); return Boolean(input && input.value === '' && results.length > 0); })()",
        (cleared) => cleared === true,
      );
      console.log(
        "BMBD_MOBILE_SEARCH_PROOF",
        JSON.stringify({
          pepsiSearchState,
          clearedPepsiSearchState,
          emptySearchState,
          clearedSearchState,
        }),
      );
      expect(clearedPepsiSearchState).toBe(true);
      expect(clearedSearchState).toBe(true);

      const productPoint =
        "(() => { const matches = [...document.querySelectorAll('ul.mt-3.grid button.food-motion')].filter((button) => { const text = button.textContent || ''; return text.includes('Pepsi') && !text.includes('Diet Pepsi'); }); if (matches.length !== 1) return null; const element = matches[0]; element.scrollIntoView({ block: 'center', behavior: 'instant' }); const rect = element.getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, productPoint);
      await waitForValue(
        client,
        "Boolean([...document.querySelectorAll('[role=\"dialog\"]')].find((dialog) => dialog.getAttribute('aria-label') === 'Pepsi'))",
        (opened) => opened === true,
      );

      await verifyDialogKeyboard(client, "Pepsi");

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

      await verifyDialogKeyboard(client, "Votre commande");

      const reopenCartPoint =
        "(() => { const matches = [...document.querySelectorAll('button')].filter((button) => (button.textContent || '').includes('Voir la commande') && (button.textContent || '').includes('1')); if (matches.length !== 1) return null; const rect = matches[0].getBoundingClientRect(); return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }; })()";
      await tap(client, reopenCartPoint);
      await waitForValue(
        client,
        "Boolean([...document.querySelectorAll('[role=\"dialog\"]')].find((dialog) => dialog.getAttribute('aria-label') === 'Votre commande'))",
        (opened) => opened === true,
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

      await client.send("Page.navigate", { url: "https://bmbd.ca/" });
      await waitForValue(
        client,
        "window.location.pathname === '/' && document.readyState === 'complete' && Boolean(document.querySelector('footer'))",
        (ready) => ready === true,
        20000,
      );
      const footerTargets = await evaluateValue<
        Array<{ tag: string; label: string; width: number; height: number }>
      >(
        client,
        "(() => { const footer = document.querySelector('footer'); footer?.scrollIntoView({ block: 'end', behavior: 'instant' }); return [...(footer?.querySelectorAll('a, button') ?? [])].map((node) => { const rect = node.getBoundingClientRect(); return { tag: node.tagName, label: node.getAttribute('aria-label') ?? node.textContent?.trim() ?? '', width: Math.round(rect.width * 100) / 100, height: Math.round(rect.height * 100) / 100 }; }).filter((target) => target.width > 0 && target.height > 0); })()",
      );
      console.log(
        "BMBD_MOBILE_FOOTER_TOUCH_TARGETS",
        JSON.stringify({
          count: footerTargets.length,
          below24px: footerTargets.filter((target) => target.height < 24),
          below44px: footerTargets.filter((target) => target.height < 44),
          targets: footerTargets,
        }),
      );
      expect(footerTargets.length).toBeGreaterThan(0);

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
      expect(menuFailures).toEqual([]);
      expect(accessibilityFailures).toEqual([]);
      expect(languageFailures).toEqual([]);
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
  }, 180000);
});
