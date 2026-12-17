import { describe, expect, it } from "vitest";
import { isPoPouletSensitivePath } from "../po-poulet-sensitive-path";

describe("Po Poulet sensitive fraud-warning routes", () => {
  it.each([
    "/account",
    "/account/sign-in",
    "/account/sign-up",
    "/account/forgot-password",
    "/checkout",
    "/orders/ord_12345",
  ])("shows on %s", (path) => expect(isPoPouletSensitivePath(path)).toBe(true));

  it.each(["/", "/menu", "/order", "/offers", "/orders", "/locations"])(
    "does not show on %s",
    (path) => expect(isPoPouletSensitivePath(path)).toBe(false),
  );
});
