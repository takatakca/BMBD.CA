import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { orderingChannels } from "@/config/external-presence";
import { Route as faq } from "@/routes/faq";
import { Route as support } from "@/routes/support.index";
import { Route as track } from "@/routes/track";

// Render the route bodies with the real BMBD channel registry, without the global app shell.
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: object) => ({ options }),
  Link: () => null,
}));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    lang: "fr",
    t: (_en: string, fr: string) => fr,
    // A customer can have a provider from a previous deployment in local storage.
    lastSupportChannel: "skip",
  }),
  useSelectedRestaurantLocation: () => ({ id: "ndg" }),
}));
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/support/callback-sheet", () => ({ CallbackSheet: () => null }));
vi.mock("@/components/order/order-timeline", () => ({ OrderTimeline: () => null }));
vi.mock("@/lib/orders/orders.functions", () => ({ listMyOrders: vi.fn() }));

describe("Server rendering with optional marketplaces", () => {
  for (const [path, route] of [
    ["/faq", faq],
    ["/support", support],
    ["/track", track],
  ] as const) {
    it(`renders ${path} with only configured marketplaces`, () => {
      const html = renderToStaticMarkup(createElement(route.options.component as ComponentType));
      expect(html).toContain("<h1");
      const configured = orderingChannels.filter((c) =>
        path === "/track" ? c.trackingUrl.trim() : c.supportUrl.trim(),
      );
      for (const channel of configured) expect(html).toContain(channel.name);
      if (!configured.some((channel) => channel.id === "doordash"))
        expect(html).not.toContain("DoorDash");
      if (!configured.some((channel) => channel.id === "skip"))
        expect(html).not.toContain("SkipTheDishes");
    });
  }
});
