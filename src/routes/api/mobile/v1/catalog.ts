/**
 * MontrealHub phone app: the menu, the restaurants and the checkout rules, as JSON (public data only).
 * See src/lib/mobile/mobile-api.server.ts and mobile/README.md.
 */
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/mobile/v1/catalog")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { mobileCatalog, requestOrigin } = await import("@/lib/mobile/mobile-api.server");
        const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
        const host = (forwardedHost || new URL(request.url).hostname)
          .toLowerCase()
          .replace(/:\d+$/, "")
          .replace(/\.$/, "");
        const alias = host.replace(/^www\./, "");
        let body;
        if (alias === "mythosgo.on2go.ca" || alias === "mythosgo.ca") {
          const { mythosMobileCatalog } = await import("@/lib/mobile/mythos-mobile-catalog.server");
          body = mythosMobileCatalog(`https://${host}`);
        } else {
          const { orderAccessConfigured } = await import("@/lib/security/order-access.server");
          const { interacRequestsEnabled } = await import("@/lib/payments/interac-config.server");
          const { cloverCheckoutConfigured } =
            await import("@/lib/integration/providers/clover/config.server");
          const { NDG_LOCATION_ID } = await import("@/config/locations");
          body = mobileCatalog(requestOrigin(request), {
            onlineOrdering: orderAccessConfigured() && cloverCheckoutConfigured(NDG_LOCATION_ID),
            interac: interacRequestsEnabled(),
          });
        }
        return new Response(JSON.stringify(body), {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=120",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
    },
  },
});
