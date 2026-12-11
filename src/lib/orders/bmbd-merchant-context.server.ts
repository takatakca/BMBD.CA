/**
 * BMBD -> TAKATAK -> Clover merchant binding.
 *
 * Read-only master entitlement lookup. This resolver never creates or updates
 * a master merchant. Missing or conflicting identifiers stop the worker.
 */
const APPROVED_CLOVER_MERCHANT_ID = "YJ4W50YPJQSQ1";
const MASTER_MERCHANT_UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface BmbdMerchantContext {
  tenantId: string;
  masterMerchantId: string;
  localVendorId: string;
  cloverMerchantId: string;
  sourceApplication: "foodhub";
}

export type BmbdMerchantEnvironment = Record<string, string | undefined>;

type EntitlementResponse = {
  ok?: boolean;
  known?: boolean;
  master_merchant_id?: string;
  store_name?: string;
};

export async function resolveBmbdMerchantContext(
  env: BmbdMerchantEnvironment = process.env,
  fetcher: typeof fetch = fetch,
): Promise<BmbdMerchantContext> {
  const tenantId = env["PPP_TENANT_ID"]?.trim() ?? "";
  const expectedTenantId = env["BMBD_TAKATAK_TENANT_ID"]?.trim() ?? "";
  const localVendorId = env["BMBD_TAKATAK_LOCAL_VENDOR_ID"]?.trim() ?? "";
  const expectedMasterMerchantId =
    env["BMBD_TAKATAK_MASTER_MERCHANT_ID"]?.trim() ?? "";
  const apiBase = env["TAKATAK_MASTER_API_URL"]?.trim() ?? "";
  const apiKey = env["TAKATAK_FOODHUB_API_KEY"]?.trim() ?? "";
  const cloverMerchantId = env["CLOVER_MERCHANT_ID"]?.trim() ?? "";
  const cloverEnvironment = env["CLOVER_ENV"]?.trim().toLowerCase() ?? "";

  if (
    !tenantId ||
    !expectedTenantId ||
    tenantId !== expectedTenantId ||
    !localVendorId ||
    !MASTER_MERCHANT_UUID.test(expectedMasterMerchantId) ||
    !apiBase ||
    !apiKey ||
    apiKey.length < 32 ||
    cloverMerchantId !== APPROVED_CLOVER_MERCHANT_ID ||
    cloverEnvironment !== "production"
  ) {
    throw new Error("BMBD merchant binding is incomplete or conflicts with owner-approved configuration");
  }

  let endpoint: URL;
  try {
    endpoint = new URL("/api/v1/merchants/entitlements", apiBase);
  } catch {
    throw new Error("TAKATAK master API URL is invalid");
  }
  if (endpoint.protocol !== "https:") {
    throw new Error("TAKATAK master API must use HTTPS");
  }

  const response = await fetcher(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      source_application: "foodhub",
      local_vendor_id: localVendorId,
    }),
    signal: AbortSignal.timeout(8_000),
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`TAKATAK merchant entitlement lookup failed (HTTP ${response.status})`);
  }

  const entitlement = (await response.json()) as EntitlementResponse;
  if (
    entitlement.ok !== true ||
    entitlement.known !== true ||
    entitlement.master_merchant_id !== expectedMasterMerchantId ||
    entitlement.store_name?.trim().toLowerCase() !== "on2go.ca"
  ) {
    throw new Error("TAKATAK merchant entitlement does not match the approved BMBD merchant");
  }

  return {
    tenantId,
    masterMerchantId: expectedMasterMerchantId,
    localVendorId,
    cloverMerchantId,
    sourceApplication: "foodhub",
  };
}
