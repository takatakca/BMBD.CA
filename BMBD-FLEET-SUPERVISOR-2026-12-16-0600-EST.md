# BMBD — Fleet Supervisor checkpoint (2026-12-16 06:00 EST)

**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Checkpoint scope:** read-only verification and append-only documentation  
**Disposition:** **NO-GO — not 100% LIVE; do not declare TAKATAK_DONE.**

## 1. Fresh public GET-only snapshot

Latest completed attempt of the existing test-only [PR #86 / CI #665](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475): **attempt 14, SUCCESS**. Both jobs succeeded: typecheck/lint/tests/server build and PostgreSQL schema/tenant-isolation.

The test source in PR #86 was inspected. It sends unauthenticated `GET` requests only, with manual redirect handling, to both `bmbd.ca` and `www.bmbd.ca`. It does not log in, submit forms, create orders, take payments or write to production.

Snapshot emitted at **2026-12-16T10:54:26.172Z = 2026-12-16 05:54:26.172 EST**:

| Public endpoint | `bmbd.ca` | `www.bmbd.ca` |
|---|---:|---:|
| `/healthz` | HTTP 200 | HTTP 200 |
| Service / status | `bmbd` / `ok` | `bmbd` / `ok` |
| Served SHA | `fea42c0d65ad962fe8734bd994b183201f8bbcb3` | Same |
| `/api/public/clover-menu` | **HTTP 503** | **HTTP 503** |
| Clover items / categories / modifier groups | null / null / null | null / null / null |
| `/api/mobile/v1/catalog` | HTTP 200; 193 items / 17 categories | HTTP 200; 193 items / 17 categories |
| `onlineOrdering` / `card` / `interac` | false / false / false | false / false / false |
| `/terms` | **HTTP 404** | **HTTP 404** |
| `/`, `/checkout`, `/menu`, `/order` | HTTP 200 page retrieval only | HTTP 200 page retrieval only |

The exact expected application SHA remains `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`. Neither public host serves it. HTTP 200 from checkout/order pages is not proof that checkout, order submission or payment works; no order/payment was attempted.

## 2. Coolify credential-presence audit

The existing boolean-only [Coolify presence audit #2](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed **SUCCESS, attempt 14**. The executed job log records:

- `PRESENT: false` at `2026-12-16T10:53:56.524Z` = **05:53:56.524 EST**.
- `BMBD_COOLIFY_API_TOKEN_PRESENT=false`.
- `No Coolify API call, no deployment, no token value printed.`

The job reads/outputs only a boolean. No secret value was read, exposed, copied or changed.

The failed application release [Deploy #598](https://github.com/takatakca/BMBD.CA/actions/runs/49545105341), which targets the exact app SHA `2ffb36db...`, is still **FAILURE**. Its log confirms all three recognized environment variables were empty: `BMBD_TOKEN`, `GENERIC_TOKEN`, and `GENERIC_API_TOKEN`. The exact gate was:

`Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`

Coolify synchronization, deployment queue and observation were skipped. Its public proof also failed because `bmbd.ca` served `fea42c0d...`, not `2ffb36db...`.

## 3. Source, CI/CD and PR state

- Current `main`: `837ff343cb7f9b50017b734a3ce5aac22f0f4d3d`.
- Comparison from application SHA `2ffb36db5ccb9792fe95d9fffa7975011ba1751f` to `main`: **11 commits ahead, 0 behind**. All 16 changed paths are Markdown documentation/status notes; no application source change is in those commits.
- Main CI #675, run [49693006520](https://github.com/takatakca/BMBD.CA/actions/runs/49693006520), attempt 2: **SUCCESS**, both jobs green, on `837ff343...`.
- Latest Deploy #635, run [49779928991](https://github.com/takatakca/BMBD.CA/actions/runs/49779928991), on the same documentation SHA: **SKIPPED**. Its deployment job is skipped; this is not a production deployment.
- The deployment workflow source uses only the `workflow_run` trigger after successful `PPPMTL CI` and has no `workflow_dispatch`. It deliberately classifies root-level Markdown-only changes as documentation-only and skips all production steps.
- [PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **OPEN / DRAFT / UNMERGED**, head `41e450943c2a8fe6d68483877451656ce18126bb`, one test-only file, GET-only. GitHub reports `mergeable=true`, but no review submissions or review threads exist. Mergeability is not approval; do not merge this test PR.
- Current `main` commit signature verification: `verified=false`, reason `unsigned`.

## 4. Drive and integration availability

Current Plugin Management search again reports Google Drive as:

- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Drive connector is available for reading or writing in this session; no Drive mirror or read-back is claimed.

Plugin search for Coolify returned other hosting products (such as Railway and Render), not a Coolify connector. Clover search did not return a Clover merchant/POS connector. No alternative host was selected and no merchant integration was changed.

## 5. Exact next priority — administrator/owner gate

The next action is **not another documentation-only CI run**. It is repository administrator provisioning through the approved GitHub secret-management screen:

1. Add the repository Actions secret `BMBD_COOLIFY_API_TOKEN`, using a least-privilege token scoped only to BMBD Coolify application `td7hwku7bjyfq5gb82fotapc`. Do not paste the token into ChatGPT, notes, source, issues or logs. The available GitHub connector does not expose repository secret-management operations; this checkpoint cannot create it.
2. The authorized Coolify application operator must independently verify runtime configuration and migration readiness for `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` (or `CLOVER_API_KEY`), `DATABASE_URL`, and `PPP_ORDER_ACCESS_SECRET`. Do not record their values in notes.
3. Only after that gate is met and the owner authorizes release, rerun the failed application release job for exact source SHA `2ffb36db...`. Require independent exact-SHA proof on both `bmbd.ca` and `www.bmbd.ca`.
4. Independently resolve Clover feed HTTP 503 and prove expected inventory parity; keep mobile ordering/card/Interac flags fail-closed until operational readiness is verified.
5. Obtain approved, authorized FR/EN terms and privacy/legal documents before publishing `/terms`; the current public route is HTTP 404.
6. A Google Drive administrator must restore/authorize the Drive connector before any Drive read/write/read-back.

## 6. Signature and audit boundary

The GitHub connector's file-writing operation cannot attach a GPG, SSH or Sigstore signature. GitHub reports commits created through it as `verified=false`, reason `unsigned`. This checkpoint is an auditable append-only record, **not a cryptographically signed note, not Matt's personal signature, and not owner/legal approval**. No signing key was requested, provided or handled.

No production deployment, merge, reset, account/permission change, DNS/Coolify/Clover/database mutation, checkout enablement, order, payment, purchase, cancellation, email or external send was performed. No reset was attempted.

**Final decision: NO-GO. `TAKATAK_DONE` is not authorized.** The exact next blocker is administrator-managed Coolify credential provisioning; Clover, legal/terms and Drive/admin gates remain separate.
