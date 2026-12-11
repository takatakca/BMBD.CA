import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { addressAt, searchAddresses } from "../address-search";
import { addressForDevice, EMPTY_DELIVERY_ADDRESS } from "../checkout-values";
import { DeliveryDetails } from "../delivery-details";

const address = {
  street: " 6280 Avenue Somerled ",
  unit: " 2 ",
  city: "Montréal",
  postalCode: "h3x2b6",
  instructions: "Driver-only instructions",
  lat: 45.47,
  lng: -73.64,
};

const { state } = vi.hoisted(() => ({
  state: {
    lang: 0,
    savedAddresses: Array.from({ length: 4 }, (_, index) => ({
      id: String(index),
      street: `Rue ${index}`,
      city: "Montréal",
      postalCode: "H3X 2B6",
    })),
    addSavedAddress: vi.fn(),
    removeSavedAddress: vi.fn(),
  },
}));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({ ...state, t: (...labels: string[]) => labels[state.lang] }),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("Guest delivery address privacy", () => {
  it.each([
    [0, "Save this address in this browser", "Remove"],
    [1, "Enregistrer cette adresse dans ce navigateur", "Supprimer"],
    [2, "Guardar esta dirección en este navegador", "Eliminar"],
  ] as const)(
    "leaves services off and every old address removable, locale %s",
    (lang, save, remove) => {
      state.lang = lang;
      const fetch = vi.fn();
      vi.stubGlobal("fetch", fetch);
      const html = renderToStaticMarkup(
        <DeliveryDetails value={address} onChange={vi.fn()} location={null} highlight={false} />,
      );
      expect(html).not.toMatch(/<iframe|<input[^>]*checked|role="combobox"/);
      expect(html).toContain("Photon");
      expect(html).toContain("Nominatim");
      expect(html).toContain("Google Maps");
      expect(html).toContain(save);
      expect(html.split(`aria-label="${remove} Rue `)).toHaveLength(5);
      expect(state.addSavedAddress).not.toHaveBeenCalled();
      expect(state.removeSavedAddress).not.toHaveBeenCalled();
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it("saves only normalized address fields, never driver notes or coordinates", () => {
    expect(addressForDevice(address)).toEqual({
      street: "6280 Avenue Somerled",
      unit: "2",
      city: "Montréal",
      province: "QC",
      postalCode: "H3X 2B6",
    });
    expect(addressForDevice(EMPTY_DELIVERY_ADDRESS)).toBeNull();
    expect(addressForDevice({ ...address, postalCode: "G1A 0A2" })).toBeNull();
  });

  it("prevents a cancelled location request or short query from contacting a provider", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const request = new AbortController();
    request.abort();
    await expect(addressAt(address.lat, address.lng, request.signal)).resolves.toBeNull();
    await expect(searchAddresses(" 12 ")).resolves.toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("omits credentials and checkout URLs and falls back to manual entry when providers fail", async () => {
    const fetch = vi.fn().mockRejectedValue(new Error("offline"));
    vi.stubGlobal("fetch", fetch);
    const request = new AbortController();
    await expect(searchAddresses(address.street, request.signal)).resolves.toEqual([]);
    await expect(addressAt(address.lat, address.lng, request.signal)).resolves.toBeNull();
    expect(fetch).toHaveBeenCalledTimes(2);
    const options = { credentials: "omit", cache: "no-store", signal: request.signal };
    expect(fetch).toHaveBeenNthCalledWith(
      1,
      expect.stringMatching(/^https:\/\/photon\.komoot\.io\//),
      expect.objectContaining({ ...options, referrerPolicy: "no-referrer" }),
    );
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      expect.stringMatching(/^https:\/\/nominatim\.openstreetmap\.org\//),
      expect.objectContaining({ ...options, referrerPolicy: "origin" }),
    );
  });
});
