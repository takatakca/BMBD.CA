# BMBD — Read-only finalization checkpoint

**Observed:** 2026-12-15 10:54 EST  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — not certified 100% LIVE**

This is a documentation-only checkpoint. No production site, DNS, Coolify, Clover, checkout, ordering, payment, customer order, secret or account setting was changed. No secret value was read or recorded.

## Current source and delivery state

- `main`: [f3d0863baaa920daf5a4cdee90d7b2a632416d7b](https://github.com/takatakca/BMBD.CA/commit/f3d0863baaa920daf5a4cdee90d7b2a632416d7b) — documentation-only commit, “docs(bmbd): record Cycle 15 metadata merge and live blockers”.
- Its parent application commit: [2ffb36db5ccb9792fe95d9fffa7975011ba1751f](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f).
- Main push CI #655: [SUCCESS](https://github.com/takatakca/BMBD.CA/actions/runs/49545552663), typecheck/lint/tests/server build and PostgreSQL isolation both passed.
- Latest deployment workflow observed (#606–#610): [#610](https://github.com/takatakca/BMBD.CA/actions/runs/49566159843) is **SKIPPED** for main SHA f3d0863. Recent deploy runs are skipped because their verified changes did not require an application deployment; no production deployment is evidenced.
- The deployment job is configured to run only after a successful CI push on current main, and treats root-level Markdown as documentation-only. This checkpoint is a root-level Markdown file by design.

## Freshest complete public HTTP snapshot available

The latest full automated GET-only observation in GitHub Actions was recorded at **2026-12-15 14:41:54.761Z (09:41:54 EST)** by the draft-only [PR #86](https://github.com/takatakca/BMBD.CA/pull/86), run [#665](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475). PR #86 remains open/draft and was not merged. Its CI jobs passed; its test code performed unauthenticated GET requests only and did not follow redirects, log in, submit an order, or make a payment.

Results were identical in critical status across apex and www:

| Host / path | HTTP | Observation |
|---|---:|---|
| `bmbd.ca/healthz` | 200 | service ok; served SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| `www.bmbd.ca/healthz` | 200 | service ok; same served SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| Both `/` | 200 | BMBD homepage title/brand detected |
| Both `/api/public/clover-menu` | 503 | no menu items/categories/modifier groups returned |
| Both `/api/mobile/v1/catalog` | 200 | 193 items; 17 categories |
| Both mobile catalog checkout flags | — | `onlineOrdering=false`, `card=false`, `interac=false` |
| Both `/terms` | 404 | legal terms route unavailable |
| Both `/checkout` | 200 | page retrieval only; does not establish working checkout |
| Both `/menu` | 200 | page retrieval only |
| Both `/order` | 200 | page retrieval only; does not establish successful order submission |

**Exact-SHA mismatch:** both public health endpoints serve `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, not the current main SHA `f3d0863...` nor its application parent `2ffb36db...`. The live site therefore remains behind the approved source checkpoint.

## Coolify credential state

- A separate boolean-only GitHub Actions check [#2](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) reported `BMBD_COOLIFY_API_TOKEN_PRESENT=false`. The job explicitly made no Coolify API call, deployment or token-value output.
- Last active deployment credential gate [#591](https://github.com/takatakca/BMBD.CA/actions/runs/49512296164) showed all three checked environment variables empty: `BMBD_TOKEN`, `GENERIC_TOKEN`, `GENERIC_API_TOKEN`.
- Exact error: `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- The later skipped deployment jobs did not re-run this credential gate and do not establish that credentials became available.

## Remaining release blockers

1. An authorized repository administrator must make the required least-privilege Coolify Actions credential available through the approved secret-management process. Do not paste a secret into chat, source code, issues, PRs or notes.
2. An owner-authorized deployment is still required; then verify both apex and www health responses report the exact approved application SHA. This audit did not deploy.
3. Clover menu feed remains HTTP 503 on both public hosts. Merchant/provider configuration and integration recovery require authorized owner/provider action; this audit made no Clover changes.
4. Mobile catalog continues to advertise disabled capabilities: online ordering, card and Interac are all false. Checkout/order page HTTP 200 is not a successful transaction proof. No real order/payment was attempted.
5. `/terms` returns HTTP 404 on both hosts. Approved legal terms and a working published route are required.
6. Google Drive is not available in this session: no connected Google Drive action/tool is exposed, and the prior Drive state is `DISABLED_BY_ADMIN / NOT_AVAILABLE`. No Drive update is claimed. A BMBD finalization package exists in the ChatGPT Files Library, but that is not a Google Drive mirror.

## Safe work completed

- Rechecked current main, latest commits, recent Actions runs, open PRs and deployment workflow state.
- Read the logs for the full GET-only public snapshot and the boolean-only credential-presence check.
- Confirmed the apex homepage is retrievable in the web reader today; the more authoritative paired-host HTTP statuses above come from the timestamped Actions snapshot.
- Preserved the test-only status of PR #86. It remains draft/open and is not merged or deployed.

**Final decision: NO-GO. Do not write TAKATAK_DONE.** The project is not 100% LIVE until all release blockers above are resolved and independently evidenced.
