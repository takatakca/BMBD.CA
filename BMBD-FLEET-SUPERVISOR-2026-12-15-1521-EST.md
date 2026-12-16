# BMBD — Fleet supervisor checkpoint (15:21 EST)

**Date:** 2026-12-15  
**Public observation:** 2026-12-15T20:21:52.772Z (15:21:52.772 EST)  
**Coolify presence-only observation:** 2026-12-15T20:21:09.472Z (15:21:09.472 EST)  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Decision:** **NO-GO — NOT 100% LIVE**

This is a new append-only documentation checkpoint. The two explicitly requested reruns were limited to the existing public GET-only snapshot job and existing Coolify credential-presence boolean job. No deployment, merge, source/config/DNS change, account or administrator-permission change, reset, purchase, upgrade, credit action, logout, code/password entry, email or external send was performed. No owner/admin/Matt decision was bypassed. No Coolify API call was made, and no secret value was read or printed.

## 1. Fresh public GET-only snapshot — CI #665, attempt 10

The prior successful job was rerun once:
- Workflow: [CI #665, attempt 10](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475)
- Snapshot observation: **2026-12-15T20:21:52.772Z (15:21:52.772 EST)**
- Run completed successfully at 20:22:01Z. Both quality/test/build and PostgreSQL tenant-isolation jobs succeeded.
- Test source was read from `test/bmbd-full-surface-readonly-final-20261215`, file `src/lib/brand/__tests__/bmbd-readonly-surface-snapshot.test.ts`.
- Source explicitly states unauthenticated GET requests only, no redirect following, no secrets/login/orders/payments/POSTs/production writes. The source covers both hosts and all listed routes; no POST, PUT, PATCH or DELETE request method was found.

| Public route | `bmbd.ca` | `www.bmbd.ca` |
|---|---:|---:|
| `/healthz` | HTTP 200 | HTTP 200 |
| Service | `bmbd`, status `ok` | `bmbd`, status `ok` |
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
| `/checkout` | HTTP 200 page read only | HTTP 200 page read only |
| `/menu` | HTTP 200 page read only | HTTP 200 page read only |
| `/order` | HTTP 200 page read only | HTTP 200 page read only |

No order, account, checkout submission or payment transaction was attempted. A page returning HTTP 200 does not certify that its transaction functionality works.

## 2. Exact application SHA and current main

- Expected application SHA remains: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Current `main` before this checkpoint: `b11efcfc918cb9335a16f84141680d25e7722a6f`.
- Public SHA on both hosts: `fea42c0d65ad962fe8734bd994b183201f8bbcb3`.
- Neither public host serves the expected application SHA.
- Comparing expected app SHA `2ffb36db...` to current main `b11efcfc...` yields 9 commits ahead and 0 behind. All changed files are root-level Markdown documentation/status files; no application source file is present in this compare.
- GitHub marks current main as `verified=false`, reason `unsigned`.

References:
- [main branch](https://github.com/takatakca/BMBD.CA/tree/main)
- [current main commit](https://github.com/takatakca/BMBD.CA/commit/b11efcfc918cb9335a16f84141680d25e7722a6f)
- [expected application commit](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f)

## 3. Coolify credential presence — attempt 10

The existing presence-only job was rerun once:
- [Coolify boolean audit workflow #2, attempt 10](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394)
- Exact job: `152878173567`
- Executed log reports `PRESENT: false` at `2026-12-15T20:21:09.4511288Z`, then `BMBD_COOLIFY_API_TOKEN_PRESENT=false` at `2026-12-15T20:21:09.4723920Z` (15:21:09.472 EST).
- Log also states: `No Coolify API call, no deployment, no token value printed.`

Only the boolean presence check was executed. The secret itself was not read, shown, copied, changed, or supplied to Coolify.

## 4. PR #86

[PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **OPEN / DRAFT / UNMERGED**.
- Head branch: `test/bmbd-full-surface-readonly-final-20261215`
- Head SHA: `41e450943c2a8fe6d68483877451656ce18126bb`
- Base: `main`
- GitHub reports `mergeable=true`; this is only mergeability metadata, not approval to merge.
- Changed files: exactly one, `src/lib/brand/__tests__/bmbd-readonly-surface-snapshot.test.ts`.
- No pull-request review submissions and no inline review threads were returned.
- Commit status endpoint previously returned `state=pending`, `total_count=0`, with no individual statuses. This does not certify the PR as approved or merged.

No merge, approval, ready-for-review transition or reviewer request was performed.

## 5. CI / Deploy workflows

- [CI #665, attempt 10](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475): **SUCCESS** — GET-only surface snapshot and both quality/PostgreSQL jobs passed.
- [CI #673](https://github.com/takatakca/BMBD.CA/actions/runs/49638133409): **SUCCESS** on documentation checkpoint `b11efcfc...`.
- [Deploy #626](https://github.com/takatakca/BMBD.CA/actions/runs/49638315126): workflow conclusion **SUCCESS**, but menu proof, Coolify credential check, source/config synchronization, deployment queue, deployment observation and exact LIVE SHA proof were **SKIPPED**. Only documentation-only recording succeeded. No production deployment occurred.
- [Deploy #627](https://github.com/takatakca/BMBD.CA/actions/runs/49638571757): **SKIPPED**; no production job ran.
- [Deploy #625](https://github.com/takatakca/BMBD.CA/actions/runs/49637726614): **SKIPPED**.
- [Deploy #624](https://github.com/takatakca/BMBD.CA/actions/runs/49623012264): workflow **SUCCESS**, documentation-only path; production deployment and exact-SHA proof steps skipped.

Workflow-level success for a documentation-only path is not a production deployment or live certification.

## 6. Google Drive / administrator state

Latest plugin discovery returns:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Drive write was attempted. No workaround or administrator-policy bypass was attempted. No Drive mirror is claimed.

## 7. Remaining blockers and decision

1. Both public hosts serve `fea42c0d...`, not expected application SHA `2ffb36db...`.
2. Latest Coolify boolean remains `PRESENT=false`.
3. Clover public menu remains HTTP 503 on both hosts.
4. `/terms` remains HTTP 404 on both hosts.
5. Online ordering, card and Interac flags remain false.
6. Checkout and order page HTTP 200 responses are not proof of a working order/payment transaction.
7. PR #86 remains open and draft; no approval/reviews are recorded.
8. Drive remains disabled by administrator.
9. Current main commit remains unsigned in GitHub metadata.

A production deployment requires the approved owner/admin-managed credential path, an approved application revision and explicit authorization. Afterward, both public hosts must serve the exact approved application SHA, and Clover, legal terms and ordering/payment capability gates must be independently verified. No such production authorization was used in this pass.

**Final decision: NO-GO. Do not declare 100% LIVE or write TAKATAK_DONE.**
