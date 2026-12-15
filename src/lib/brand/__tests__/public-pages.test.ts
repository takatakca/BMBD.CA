import { describe, expect, it } from "vitest";
import { publicBrandPage } from "../public-pages.server";
import privacy from "../pages/privacy.html?raw";
import deletion from "../pages/data-deletion.html?raw";

describe("Café Bolon public routes", () => {
  it.each(["bolon.ca", "www.bolon.ca", "BOLON.CA:443"])("keeps menu parameters on %s", (host) => {
    for (const path of ["/meal-listing", "/meal-listing/"]) {
      for (const method of ["GET", "HEAD"]) {
        const res = publicBrandPage(
          new Request("https://" + host + path + "?lang=fr&x=a%2Fb&tag=a&tag=b", { method }),
        );
        expect(res?.status).toBe(301);
        expect(res?.headers.get("Location")).toBe("/menu?lang=fr&x=a%2Fb&tag=a&tag=b");
      }
    }
  });
  it("does not intercept other hosts, methods or routes", () => {
    for (const host of ["bmbd.ca", "bolon.ca.example.org", "example.org"]) {
      expect(publicBrandPage(new Request("https://" + host + "/meal-listing"))).toBeUndefined();
    }
    expect(publicBrandPage(new Request("https://bolon.ca/menu"))).toBeUndefined();
    expect(
      publicBrandPage(new Request("https://bolon.ca/meal-listing", { method: "POST" })),
    ).toBeUndefined();
  });
  it.each([
    ["privacy.html", privacy],
    ["data-deletion.html", deletion],
  ] as const)("serves %s for the requested brand only", async (path, source) => {
    const url = "https://bmbd.ca/" + path;
    const headers = { "x-forwarded-host": "www.bolon.ca, internal" };
    const res = publicBrandPage(new Request(url, { headers }));
    const html = await res?.text();
    expect(res?.status).toBe(200);
    expect(res?.headers.get("Vary")).toContain("X-Forwarded-Host");
    expect(html).toContain("Café Bolon");
    expect(html).toContain("bolon.ca");
    expect(html).not.toMatch(/bmbd|Bin Molle/i);
    expect(html).toContain("MontrealHub");
    for (const language of ["fr", "en", "es"]) expect(html).toContain(`<section id="${language}"`);
    expect(await publicBrandPage(new Request(url))?.text()).toBe(source);
    expect(publicBrandPage(new Request(url, { headers, method: "HEAD" }))?.body).toBeNull();
  });
});
