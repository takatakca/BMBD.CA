# BMBD — Fleet supervisor checkpoint (read-only)

**Pass:** 2026-12-15 14:04 EST — continuation / deployment status recheck  
**Public GET-only observation:** 2026-12-15T19:03:46.172Z (14:03:46.172 EST)  
**Coolify presence-only observation:** 2026-12-15T19:03:06.208Z (14:03:06.208 EST)  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — NOT 100% LIVE**

This is an append-only documentation checkpoint. Public verification uses unauthenticated HTTPS GET only, with redirects disabled. The Coolify audit evaluates only a boolean. No production code, configuration, DNS, Coolify, Clover, checkout, orders, payments, secret values, customer records, or account state were changed. No deployment, merge, reset, purchase, upgrade, credits, logout, account addition/change, code/password entry, email, or external send was performed. No operational approval card appeared or was used.

## 1. GitHub main and expected application SHA

- Current `main`: `dc55bcf47a6e933a49d49983560cc144d79d41ea`.
- Expected application revision: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Public apex and www both continue to serve `fea42c0d65ad962fe8734bd994b183201f8bbcb3` from `/healthz`, which does not match expected application SHA `2ffb36db...` or current main documentation SHA `dc55bcf...`.
- Comparing expected application commit `2ffb36db...` to current main `dc55bcf...` shows six commits ahead, zero behind. All changes in that compare are root-level Markdown documentation/checkpoint files; there are no application source-code changes in that delta. Current main is not a new application revision to deploy.
- GitHub branch metadata reports the current main commit as `verified=false`, reason `unsigned`.

Links:
- [main branch](https://github.com/takatakca/BMBD.CA/tree/main)
- [current main commit](https://github.com/takatakca/BMBD.CA/commit/dc55bcf47a6e933a49d49983560cc144d79d41ea)
- [expected application commit](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f)

## 2. Fresh public GET-only snapshot — PR #86, attempt 8

[PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **OPEN / DRAFT / UNMERGED**. The test source was read from branch `test/bmbd-full-surface-readonly-final-20261215` and confirms:
- `GET` only;
- `redirect: "manual"`;
- hosts `bmbd.ca` and `www.bmbd.ca`;
- endpoints `/healthz`, `/api/public/clover-menu`, `/api/mobile/v1/catalog`, `/terms`, plus page reads;
- no POST requests, credentials, login, orders or payments.

[CI #665, attempt 8](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475) completed successfully at 14:03:54 EST. Both quality/test/build and PostgreSQL isolation jobs succeeded. Snapshot observation: **2026-12-15T19:03:46.172Z (14:03:46.172 EST)**.

| Host / path | HTTP | Observation |
|---|---:|---|
| `bmbd.ca/healthz` | 200 | status `ok`, service `bmbd`, served SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| `www.bmbd.ca/healthz` | 200 | Same service status and served SHA |
| Both `/api/public/clover-menu` | **503** | items, categories and modifier groups unavailable (`null`) |
| Both `/api/mobile/v1/catalog` | 200 | 193 items; 17 categories |
| Both catalogue capacity flags | — | `onlineOrdering=false`, `card=false`, `interac=false` |
| Both `/terms` | **404** | terms route unavailable |
| Both homepages `/` | 200 | BMBD-branded title detected |
| Both `/checkout` | 200 | page fetch only; no payment transaction certified |
| Both `/menu` | 200 | page fetch only |
| Both `/order` | 200 | page fetch only; no order submission certified |

The exact-SHA production gate remains failed on both public hosts.

## 3. Coolify secret presence — attempt 8, exact log verified

[BMBD Coolify credential-presence audit #2, attempt 8](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed successfully. Its **exact job log** (job `152820901578`) shows:

- `PRESENT: false` at `2026-12-15T19:03:06.1875746Z` (14:03:06.187 EST);
- `BMBD_COOLIFY_API_TOKEN_PRESENT=false` at `2026-12-15T19:03:06.2086587Z` (14:03:06.208 EST);
- `No Coolify API call, no deployment, no token value printed.`

Only a presence boolean was evaluated. No secret value was read, displayed, copied, or changed, and no Coolify API call was made.

**Extraction clarification:** an earlier automated text extraction matched the literal `true) echo ...` branch in the shell script. That string is not the result. The exact job log confirms the execution result is **false**.

## 4. CI / Deploy workflow interpretation

- [CI #665, attempt 8](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475): **SUCCESS** — GET-only snapshot quality/build job and PostgreSQL isolation job both passed.
- [Main CI #671](https://github.com/takatakca/BMBD.CA/actions/runs/49621980060): **SUCCESS** for current documentation commit `dc55bcf...`.
- [Deploy #622](https://github.com/takatakca/BMBD.CA/actions/runs/49622200099): workflow conclusion **SUCCESS**, but source-derived menu proof, Coolify credential check, synchronization, deployment queue, deployment observation and exact live SHA proof were all **SKIPPED**. Only the documentation-only recording path succeeded. This was not a production deployment.
- [Deploy #623](https://github.com/takatakca/BMBD.CA/actions/runs/49622572844): **SKIPPED**; no production deployment.
- Previous [Deploy #621](https://github.com/takatakca/BMBD.CA/actions/runs/49621751823) and [Deploy #620](https://github.com/takatakca/BMBD.CA/actions/runs/49620823156): **SKIPPED**.
- Earlier [Deploy #619](https://github.com/takatakca/BMBD.CA/actions/runs/49605461064) had workflow conclusion **SUCCESS**, but its production steps were skipped; it is not evidence of a live deployment.
- Previous [CI #670](https://github.com/takatakca/BMBD.CA/actions/runs/49605227131): **SUCCESS** on the preceding documentation-only head.

A successful workflow conclusion is not a successful production deployment.

## 5. Google Drive

Fresh plugin discovery continues to report:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Google Drive write action is available. No Drive checkpoint was written or claimed. This GitHub file is not a Drive mirror.

## 6. Outstanding NO-GO blockers

1. Both public hosts serve `fea42c0d...`, not expected application SHA `2ffb36db...`.
2. `BMBD_COOLIFY_API_TOKEN_PRESENT=false` remains the result of the newest exact boolean-only log.
3. Clover endpoint remains HTTP 503 on both hosts.
4. `/terms` remains HTTP 404 on both hosts.
5. Online ordering, card and Interac capacity flags remain false.
6. HTTP 200 on `/checkout` and `/order` proves page retrieval only, not a working transaction.
7. Drive remains disabled by administrator, preventing a Drive mirror.
8. Current main commits are unsigned according to GitHub metadata; no cryptographic signing capability is exposed by the available writer.

Before any 100% LIVE declaration, an authorized administrator-managed deployment credential must be made available through the approved secret-management process; an approved application revision must be deployed only after explicit owner authorization; both public hosts must independently serve the exact approved application SHA; Clover, reviewed legal terms and ordering/payment capability gates must be resolved and verified. No such operational approval card appeared during this pass.

**Final decision: NO-GO. Do not declare 100% LIVE or write TAKATAK_DONE.**
