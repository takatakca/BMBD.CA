import type { ReactNode } from "react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { CartPanel } from "@/components/order/cart-panel";
import { useBrand, useSelectedBrandKitchenLocation } from "@/context/brand";
import { canUseIntegratedCart } from "@/lib/brand/checkout-availability";

/** Header, footer and the shared overlays (search, order choices, one cart) around a franchise page. */
export function FranchiseShell({ children }: { children: ReactNode }) {
  const brand = useBrand();
  const selectedKitchen = useSelectedBrandKitchenLocation();
  const canUseCart =
    canUseIntegratedCart(brand.id, selectedKitchen.id) && selectedKitchen.ordering.direct;

  return (
    <div id="top" className="min-h-screen bg-background">
      <PPPHeader />
      <main>{children}</main>
      <PPPFooter />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      {canUseCart && <CartPanel />}
    </div>
  );
}
