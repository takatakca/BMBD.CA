# BMBD — Fleet supervisor checkpoint (read-only)

**Pass:** 2026-12-15 13:59 EST — Recheck Deployment Status  
**Latest public GET snapshot:** 2026-12-15T18:59:55.716Z (13:59:55.716 EST)  
**Latest Coolify secret-presence check:** 2026-12-15T18:59:28.599Z (13:59:28.599 EST)  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — NOT 100% LIVE**

This checkpoint is append-only documentation. The public snapshot uses unauthenticated HTTPS GET only, with redirects disabled. The Coolify audit checks only a boolean. No production code, configuration, DNS, Coolify, Clover, checkout, orders, payments, secrets, account state or customer records were changed. No merge, deployment, reset, purchase, upgrade, credits, logout, account addition/change, code/password entry, email or external send was performed. No operational approval card was presented or acted upon.

## 1. Current main and expected application SHA

- Current `main`: `0e5971d68618b13c66f3b245054baca055fb8e64`.
- Expected application revision: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- The public hosts currently return `fea42c0d65ad962fe8734bd994b183201f8bbcb3` from `/healthz`, which matches neither the expected application SHA nor current main.
- Important distinction: current main SHA `0e5971d...` is a documentation-only head. Comparing application SHA `2ffb36db...` with main shows six commits ahead and no behind; every changed path in that delta is root-level Markdown documentation. No application source change in that delta makes `0e5971d...` a new deployable application revision.
- GitHub marks the current main commit `verified=false`, reason `unsigned`.

Links:
- [main branch](https://github.com/takatakca/BMBD.CA/tree/main)
- [current main commit](https://github.com/takatakca/BMBD.CA/commit/0e5971d68618b13c66f3b245054baca055fb8e64)
- [expected application commit](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f)

## 2. Fresh public GET-only snapshot — PR #86, attempt 7

[PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **OPEN / DRAFT / UNMERGED**. Its test source was re-read from branch `test/bmbd-full-surface-readonly-final-20261215`: it uses `GET` only, sets `redirect: "manual"`, targets both `bmbd.ca` and `www.bmbd.ca`, and includes the health, Clover menu, mobile catalogue and terms routes. It does not send POST requests, log in, use credentials, or initiate orders/payments.

[CI #665, attempt 7](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475) completed successfully. Both quality/test/build and PostgreSQL isolation jobs passed. Captured observation: **2026-12-15T18:59:55.716Z (13:59:55.716 EST)**.

| Host / path | HTTP | Observed result |
|---|---:|---|
| `bmbd.ca/healthz` | 200 | service `bmbd`, status `ok`, SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| `www.bmbd.ca/healthz` | 200 | Same service status and same SHA |
| Both `/api/public/clover-menu` | **503** | Items, categories and modifier groups unavailable (`null`) |
| Both `/api/mobile/v1/catalog` | 200 | 193 items; 17 categories |
| Both catalogue checkout flags | — | `onlineOrdering=false`, `card=false`, `interac=false` |
| Both `/terms` | **404** | Terms route unavailable |
| Both homepages `/` | 200 | BMBD-branded page title detected |
| Both `/checkout` | 200 | Page retrieval only; no payment flow certified |
| Both `/menu` | 200 | Page retrieval only |
| Both `/order` | 200 | Page retrieval only; no order submission certified |

Exact-SHA gate is still failed on both hosts. HTTP 200 for a page is not proof of a successful checkout or order transaction.

## 3. Coolify credential presence — boolean only

[BMBD Coolify credential-presence audit #2, attempt 7](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed successfully. The log at **2026-12-15T18:59:28.599Z (13:59:28.599 EST)** reports:

```
BMBD_COOLIFY_API_TOKEN_PRESENT=false
No Coolify API call, no deployment, no token value printed.
```

Only the presence boolean was evaluated. No token value was accessed, printed, copied, or changed, and no Coolify API was called. The required credential remains absent; deployment must not be attempted around this gate.

## 4. Recent CI and deployment workflow interpretation

- [CI #665, attempt 7](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475): **SUCCESS** — GET-only snapshot job and PostgreSQL isolation job both passed.
- [Main CI #670](https://github.com/takatakca/BMBD.CA/actions/runs/49605227131): **SUCCESS** for documentation-only main SHA `0e5971d...`.
- [Deploy #621](https://github.com/takatakca/BMBD.CA/actions/runs/49621751823): workflow/job **SKIPPED**.
- [Deploy #620](https://github.com/takatakca/BMBD.CA/actions/runs/49620823156): workflow/job **SKIPPED**.
- [Deploy #619](https://github.com/takatakca/BMBD.CA/actions/runs/49605461064): workflow conclusion **SUCCESS**, but the steps for Coolify credential check, configuration sync, forced deployment, deployment observation and exact live SHA proof were **SKIPPED**. Only the documentation-only record path succeeded. This is not a production deployment.
- [CI #669](https://github.com/takatakca/BMBD.CA/actions/runs/49605092927) for a superseded documentation commit was cancelled; later main CI #670 succeeded.

No recent run above establishes a production deployment or exact-SHA LIVE proof.

## 5. Google Drive status

Fresh plugin discovery still reports:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Drive connection or write action is available. **No Drive checkpoint was written or claimed.** The GitHub note is not a Google Drive mirror.

## 6. Remaining blockers and release gate

1. Public apex and www both serve `fea42c0d...`, not expected application SHA `2ffb36db...`. Current main `0e5971d...` is documentation-only and is not the application SHA to deploy.
2. `BMBD_COOLIFY_API_TOKEN_PRESENT=false`; authorized administrator-managed secret provisioning remains outstanding.
3. Clover feed remains HTTP 503 on both hosts.
4. `/terms` remains HTTP 404 on both hosts.
5. Online ordering, card and Interac flags remain false.
6. `/checkout` and `/order` HTTP 200 responses are page retrievals only; no live transaction was tested.
7. Google Drive remains disabled by administrator, so no Drive mirror is possible.

Before any 100% LIVE declaration: an authorized administrator must provision the least-privilege deployment credential through the approved secret-management process; an owner-authorized deployment must then deploy the approved application revision; both public hosts must independently return the exact approved SHA; Clover, legal terms and ordering/payment gates must also be resolved and verified. No such operational approval card was present in this pass.

## 7. Signature limitation

The available GitHub file-writing connection does not expose GPG/Sigstore signing or a signature payload. GitHub reports current main as `verified=false`, reason `unsigned`. This is an auditable repository checkpoint, not a cryptographically signed attestation.

**Final decision: NO-GO. Do not declare 100% LIVE or write TAKATAK_DONE.**
