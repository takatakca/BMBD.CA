import privacy from "./pages/privacy.html?raw";
import deletion from "./pages/data-deletion.html?raw";

// Nitro serves public/ before the application. Keep the original markup as
// templates so each host gets its own title and text at the same public URL.
export function publicBrandPage(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  const { pathname, host, search } = new URL(request.url);
  const page =
    pathname === "/privacy.html" ? privacy : pathname === "/data-deletion.html" ? deletion : null;
  const legacyMenu = pathname === "/meal-listing" || pathname === "/meal-listing/";
  if (!page && !legacyMenu) return;

  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const domain = forwarded || request.headers.get("host") || host;
  const bolon = /^(?:www\.)?bolon\.ca\.?(?::\d+)?$/i.test(domain);
  const headers = new Headers({ "Cache-Control": "no-store", Vary: "Host, X-Forwarded-Host" });
  if (!page) {
    if (!bolon) return;
    headers.set("Location", "/menu" + search);
    return new Response(null, { status: 301, headers });
  }
  headers.set("Content-Type", "text/html; charset=utf-8");
  const html = bolon
    ? page.replaceAll("bmbd.ca", "bolon.ca").replace(/Bin Molle &(?:amp;)? Bin Dure/g, "Café Bolon")
    : page;
  return new Response(request.method === "HEAD" ? null : html, { headers });
}
