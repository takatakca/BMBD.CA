const SENSITIVE_ROUTE_PATTERNS = [
  /^\/account(?:\/.*)?\/?$/,
  /^\/checkout\/?$/,
  /^\/orders\/[^/]+\/?$/,
];

/** The Po Poulet call-scam warning is shown only before account, payment and order-confirmation steps. */
export function isPoPouletSensitivePath(pathname: string): boolean {
  return SENSITIVE_ROUTE_PATTERNS.some((pattern) => pattern.test(pathname));
}
