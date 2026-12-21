// Integration check for the compiled Nitro server. Only connect to a local child.
// Run after NITRO_PRESET=node-server bun run build. Never use a running site.
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:net";
import { request } from "node:http";
import { existsSync } from "node:fs";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

const entry = ".output/server/index.mjs";
const loopback = "127.0.0.1";
const hosts = ["bolon.ca", "www.bolon.ca"];
const routes = [
  "/privacy.html",
  "/data-deletion.html",
  "/account",
  "/account/sign-in",
  "/account/sign-up",
  "/account/forgot-password",
];
let child;
let port;
function read(host, path, method = "GET", forwarded = false) {
  const headers = forwarded
    ? { host: "localhost", "x-forwarded-host": host, "x-forwarded-proto": "https" }
    : { host };
  return new Promise((resolve, reject) => {
    const req = request({ hostname: loopback, port, path, method, headers }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (s) => {
        body += s;
      });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
      res.on("error", reject);
    });
    req.setTimeout(8000, () => req.destroy(new Error("local Nitro timeout")));
    req.on("error", reject);
    req.end();
  });
}
describe.skipIf(!process.env.CI && !existsSync(entry))("Brand built HTTP routes", () => {
  beforeAll(async () => {
    expect(existsSync(entry)).toBe(true);
    const socket = createServer();
    socket.listen(0, loopback);
    await once(socket, "listening");
    port = socket.address().port;
    await new Promise((done) => socket.close(done));
    const head = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
    child = spawn(process.execPath, [entry], {
      env: {
        NODE_ENV: "production",
        HOST: loopback,
        NITRO_HOST: loopback,
        PORT: String(port),
        NITRO_PORT: String(port),
        PATH: process.env.PATH,
      },
      stdio: "ignore",
    });
    for (let i = 0; i < 100; i++) {
      if (child.exitCode !== null) throw new Error("Nitro exited before readiness");
      const res = await read(hosts[0], "/healthz").catch(() => null);
      if (res?.status === 200) {
        expect(JSON.parse(res.body)).toMatchObject({
          status: "ok",
          service: "bmbd",
          commit: head,
        });
        console.log("Local Nitro build", head);
        return;
      }
      await delay(100);
    }
    throw new Error("Nitro was not ready");
  }, 25000);
  afterAll(() => {
    if (child && child.exitCode === null) child.kill("SIGTERM");
  });

  for (const host of hosts)
    for (const forwarded of [false, true]) {
      const mode = forwarded ? "forwarded" : "direct";
      for (const path of routes)
        it(
          host + " " + mode + " " + path,
          async () => {
            const res = await read(host, path, "GET", forwarded);
            expect(res.status).toBe(200);
            const html = res.body.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
            expect(/<title[^>]*>[^<]*Café Bolon/i.test(html)).toBe(true);
            const visible = html.replace(/<[^>]+>/g, " ");
            expect(/Café Bolon/i.test(visible)).toBe(true);
            expect(/\bBMBD\b|Bin Molle/i.test(visible)).toBe(false);
            if (path.endsWith(".html")) {
              for (const lang of ["fr", "en", "es"])
                expect(html.includes('id="' + lang + '"')).toBe(true);
              const head = await read(host, path, "HEAD", forwarded);
              expect(head.status).toBe(200);
              expect(head.body).toBe("");
            }
          },
          15000,
        );
      for (const method of ["GET", "HEAD"])
        for (const path of [
          "/meal-listing",
          "/meal-listing/",
          "/meal-listing/?lang=es&tag=a&tag=b",
        ])
          it([host, mode, method, path].join(" "), async () => {
            const res = await read(host, path, method, forwarded);
            expect(res.status).toBe(301);
            expect(res.headers.location).toBe(
              path.includes("?") ? "/menu?lang=es&tag=a&tag=b" : "/menu",
            );
            if (method === "HEAD") expect(res.body).toBe("");
          });
    }
  for (const host of ["ocrepe.ca", "www.ocrepe.ca"]) {
    it(host + " publishes the approved kitchen locations", async () => {
      const street = "6284 Av. Somerled";
      const directions = encodeURIComponent(street + ", Montréal, QC H3X 2B6");
      const wrongStreet = /6280 Av\.? Somerled/;

      for (const path of ["/", "/locations", "/marques/ocrepe"]) {
        const page = await read(host, path);
        expect(page.status).toBe(200);
        const visible = page.body.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
        expect(visible).toContain(street);
        expect(visible).toContain("5839 Rue Jean-Talon E");
        expect(visible).not.toMatch(wrongStreet);
        if (path !== "/locations") {
          expect(page.body).toContain('"streetAddress":"' + street + '"');
          expect(page.body).toContain(directions);
        }
      }

      const ndg = await read(host, "/locations/ndg");
      expect(ndg.status).toBe(200);
      expect(ndg.body.match(/<address\b[^>]*>[\s\S]*?<\/address>/)?.[0]).toContain(street);
      expect(ndg.body).toContain('"streetAddress":"' + street + '"');
      expect(ndg.body).toContain("destination=" + directions);
      expect(ndg.body).toContain("q=" + directions + "&amp;output=embed");
      const renderedDetail = ndg.body.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");
      expect(wrongStreet.test(renderedDetail), "rendered NDG street").toBe(false);
      expect(renderedDetail).not.toContain(encodeURIComponent("6280 Av. Somerled"));

      const saintLeonard = await read(host, "/locations/saint-leonard");
      expect(saintLeonard.status).toBe(200);
      expect(saintLeonard.body).toContain('"streetAddress":"5839 Rue Jean-Talon E"');

      const facts = await read(host, "/llms.txt");
      expect(facts.status).toBe(200);
      expect(facts.body).toContain(street);
      expect(facts.body).toContain("5839 Rue Jean-Talon E");
      expect(facts.body).not.toMatch(wrongStreet);
    });
  }

  it("keeps the existing BMBD and PPP NDG addresses, and the Po Poulet location boundary", async () => {
    for (const host of ["bmbd.ca", "pppmtl.com"]) {
      const page = await read(host, "/locations/ndg");
      expect(page.status).toBe(200);
      expect(page.body).toContain('"streetAddress":"6280 Av. Somerled"');
      expect(page.body).not.toContain("6284 Av. Somerled");
    }
    const poPoulet = await read("popoulet.ca", "/locations/saint-leonard");
    expect(poPoulet.status).toBe(200);
    expect(poPoulet.body).toContain('"streetAddress":"5839 Rue Jean-Talon E"');
    expect(poPoulet.body).not.toContain("6284 Av. Somerled");
    expect((await read("popoulet.ca", "/locations/ndg")).status).toBe(404);
  });

  for (const path of routes.slice(0, 2))
    it("preserves BMBD " + path, async () => {
      const page = await read("bmbd.ca", path);
      expect(page.status).toBe(200);
      expect(page.body.includes("bmbd.ca")).toBe(true);
      expect(page.body.includes("Café Bolon")).toBe(false);
    });
});
