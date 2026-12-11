import { describe, expect, it, vi } from "vitest";
import { resolveBmbdMerchantContext } from "../bmbd-merchant-context.server";

const env = {
  PPP_TENANT_ID: "bmbd-live-tenant",
  BMBD_TAKATAK_TENANT_ID: "bmbd-live-tenant",
  BMBD_TAKATAK_LOCAL_VENDOR_ID: "bmbd-source-vendor",
  BMBD_TAKATAK_MASTER_MERCHANT_ID: "123e4567-e89b-42d3-a456-426614174000",
  TAKATAK_MASTER_API_URL: "https://takatak.ca",
  TAKATAK_FOODHUB_API_KEY: "x".repeat(40),
  CLOVER_MERCHANT_ID: "YJ4W50YPJQSQ1",
  CLOVER_ENV: "production",
};

describe("BMBD TAKATAK merchant context", () => {
  it("fails closed when the authoritative tenant mapping is incomplete", async () => {
    const fetcher = vi.fn<typeof fetch>();
    await expect(
      resolveBmbdMerchantContext(
        { ...env, BMBD_TAKATAK_LOCAL_VENDOR_ID: "" },
        fetcher,
      ),
    ).rejects.toThrow("incomplete or conflicts");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("fails closed when the Clover merchant differs from Matt's approved merchant", async () => {
    const fetcher = vi.fn<typeof fetch>();
    await expect(
      resolveBmbdMerchantContext({ ...env, CLOVER_MERCHANT_ID: "OTHER" }, fetcher),
    ).rejects.toThrow("incomplete or conflicts");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("refuses an unknown or mismatched master entitlement", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          known: true,
          master_merchant_id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
          store_name: "On2GO.CA",
        }),
        { status: 200 },
      ),
    );
    await expect(resolveBmbdMerchantContext(env, fetcher)).rejects.toThrow(
      "does not match the approved BMBD merchant",
    );
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("returns the binding only after a matching read-only TAKATAK entitlement", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          known: true,
          master_merchant_id: env.BMBD_TAKATAK_MASTER_MERCHANT_ID,
          store_name: "On2GO.CA",
        }),
        { status: 200 },
      ),
    );
    await expect(resolveBmbdMerchantContext(env, fetcher)).resolves.toEqual({
      tenantId: env.PPP_TENANT_ID,
      masterMerchantId: env.BMBD_TAKATAK_MASTER_MERCHANT_ID,
      localVendorId: env.BMBD_TAKATAK_LOCAL_VENDOR_ID,
      cloverMerchantId: "YJ4W50YPJQSQ1",
      sourceApplication: "foodhub",
    });
    const [, request] = fetcher.mock.calls[0] ?? [];
    expect(request?.method).toBe("POST");
    expect(request?.headers).toMatchObject({
      Authorization: `Bearer ${env.TAKATAK_FOODHUB_API_KEY}`,
    });
    expect(String(request?.body)).toContain('"source_application":"foodhub"');
  });
});
