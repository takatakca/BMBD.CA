# BMBD — Fleet supervisor checkpoint (15:17 EST)

**Date:** 2026-12-15  
**Observation window:** 15:17:06.981–15:17:52 EST  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Decision:** **NO-GO — not 100% LIVE**

This is a new append-only documentation checkpoint. It records current read-only observations only. No production deployment, merge, checkout/order/payment, reset, account or permission change, code/password entry, email, external send, purchase, upgrade, credit action, or logout was performed. No owner/admin/Matt decision was bypassed, and no permission was granted or changed in an external system. No operational approval card was presented or used.

## 1. Public GET-only status — latest successful snapshot

Latest snapshot: [CI #665, attempt 9](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475).  
Snapshot emitted at **2026-12-15T20:17:45.654Z (15:17:45.654 EST)**. Run completed successfully at **20:17:52Z**. Both jobs, quality/test/build and PostgreSQL schema/tenant isolation, completed successfully.

The test file was read from branch `test/bmbd-full-surface-readonly-final-20261215`. It explicitly describes unauthenticated GET requests only, no redirect following, no POST/secret/login/order/payment or production write; it tests both hosts and all eight routes below. Its source contains no POST, PUT, PATCH or DELETE method.

| Public route | `bmbd.ca` | `www.bmbd.ca` |
|---|---:|---:|
| `/healthz` | HTTP 200 | HTTP 200 |
| Served application SHA | `fea42c0d65ad962fe8734bd994b183201f8bbcb3` | Same SHA |
| `/api/public/clover-menu` | **HTTP 503** | **HTTP 503** |
| Clover items/categories/modifier groups | null | null |
| `/api/mobile/v1/catalog` | HTTP 200 | HTTP 200 |
| Catalogue | 193 items / 17 categories | 193 items / 17 categories |
| `onlineOrdering` | false | false |
| `card` | false | false |
| `interac` | false | false |
| `/terms` | **HTTP 404** | **HTTP 404** |
| `/` | HTTP 200 | HTTP 200 |
| `/checkout` | HTTP 200 page read | HTTP 200 page read |
| `/menu` | HTTP 200 page read | HTTP 200 page read |
| `/order` | HTTP 200 page read | HTTP 200 page read |

HTTP 200 on the checkout/order pages means page retrieval only; no order or payment transaction was attempted or certified.

## 2. Exact SHA and GitHub source state

- Expected application SHA: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Current `main` at recheck: `4c0a3f2930fd5cb61e3ef182616e827b14cad6a6`.
- Public SHA on both hosts: `fea42c0d65ad962fe8734bd994b183201f8bbcb3`.
- The served SHA therefore still does **not** match the expected application SHA.
- Comparing expected application SHA `2ffb36db...` to current main `4c0a3f2...` yields 8 commits ahead and 0 behind. The changed files are root-level Markdown status/checkpoint files only; there are no application source changes in this delta.
- GitHub reports current main commit as `verified=false`, reason `unsigned`.

References:
- [main branch](https://github.com/takatakca/BMBD.CA/tree/main)
- [current main commit](https://github.com/takatakca/BMBD.CA/commit/4c0a3f2930fd5cb61e3ef182616e827b14cad6a6)
- [expected application commit](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f)

## 3. Coolify presence-only audit

[Coolify presence-only workflow #2, attempt 9](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394), job `152875252552`, completed successfully.

Exact executed log:
- `PRESENT: false` at `2026-12-15T20:17:06.9606143Z` (15:17:06.960 EST);
- `BMBD_COOLIFY_API_TOKEN_PRESENT=false` at `2026-12-15T20:17:06.9809938Z` (15:17:06.980 EST);
- `No Coolify API call, no deployment, no token value printed.`

Only the presence boolean was evaluated. The secret itself was not read, shown, copied, or changed. No Coolify API call was made. This remains a hard blocker for a deployment proof.

## 4. PR and CI / Deploy

[PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **OPEN / DRAFT / UNMERGED**. Its only changed file is the GET-only surface snapshot test. The PR head is `41e450943c2a8fe6d68483877451656ce18126bb`.

- [CI #665, attempt 9](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475): **SUCCESS**, including snapshot and PostgreSQL isolation jobs.
- [CI #672](https://github.com/takatakca/BMBD.CA/actions/runs/49622807779): **SUCCESS** on main `4c0a3f2...`.
- [Deploy #624](https://github.com/takatakca/BMBD.CA/actions/runs/49623012264): workflow conclusion **SUCCESS**, but source-derived menu proof, Coolify credential check, config synchronization, deployment queue, deployment observation and exact live SHA proof were all **SKIPPED**. Only the documentation-only recording path ran. This was not a production deployment.
- [Deploy #625](https://github.com/takatakca/BMBD.CA/actions/runs/49637726614): **SKIPPED**; no production deployment.
- [Deploy #623](https://github.com/takatakca/BMBD.CA/actions/runs/49622572844): **SKIPPED**.
- [Deploy #622](https://github.com/takatakca/BMBD.CA/actions/runs/49622200099): workflow **SUCCESS**, documentation-only path; all production steps skipped.
- [Deploy #621](https://github.com/takatakca/BMBD.CA/actions/runs/49621751823) and [Deploy #620](https://github.com/takatakca/BMBD.CA/actions/runs/49620823156): **SKIPPED**.

A CI success or a documentation-only Deploy workflow success is not a live deployment or proof of exact served SHA.

## 5. Google Drive / admin blocker

Latest plugin discovery still returns:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Drive write was performed, no bypass was attempted, and no Drive mirror is claimed.

## 6. Network verification limitation

A separate curl attempt from the working container failed to resolve `bmbd.ca` and `www.bmbd.ca` (`curl: (6) Could not resolve host`). This is recorded only as a limitation of that execution environment; it is **not** treated as evidence that the public domains have broken DNS. The public status above comes from the completed GET-only GitHub Actions runner snapshot.

## 7. Remaining gates / decision

1. Both hosts still serve `fea42c0d...`, not expected app SHA `2ffb36db...`.
2. Latest Coolify presence result remains `false`; no token value is available or exposed.
3. Clover remains HTTP 503 on both hosts.
4. `/terms` remains HTTP 404 on both hosts.
5. Ordering, card and Interac capabilities remain false.
6. Checkout/order page retrieval is not transaction proof.
7. Drive remains disabled by administrator.
8. Current main commit remains unsigned per GitHub metadata.

Any subsequent deployment requires the approved owner/admin-managed credential path and explicit authorization; then the exact approved app SHA must be served by both hosts and Clover, legal terms, and order/payment capability gates must be independently verified. No such operational approval was used during this pass.

**Final decision: NO-GO. Do not declare 100% LIVE or write TAKATAK_DONE.**
