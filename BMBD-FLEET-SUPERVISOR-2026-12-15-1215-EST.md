# BMBD — Fleet supervisor checkpoint (read-only)

**Pass label:** 2026-12-15 12:15 EST fleet supervisor pass  
**Live observation window:** 2026-12-15 12:31:53–12:32:35 EST  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — NOT 100% LIVE**

This is an append-only, documentation-only checkpoint. Production verification was unauthenticated HTTPS GET only. No production code, configuration, DNS, Coolify, Clover, checkout, order, payment, customer, credential, or account state was changed. No merge, deploy, purchase, email, external send, reset, logout, account addition, code entry, or password handling was performed.

## 1. GitHub source and release SHA gate

- Current `main`: `913c7f320c4de8cbbf65497be0f57d93896d33f5` — documentation checkpoint commit.
- Expected application source revision: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- GitHub compare from application revision to current main: 3 commits ahead, 0 behind; changed files are root-level Markdown documentation only (`BLOCKERS.md`, `HANDOFF.md`, `NOTES.md`, `STATUS.md`, `TASK-QUEUE.md`, `WORKLOG.md`, and the two prior status notes). No application-code file is changed by those three commits.
- Both public hosts still serve `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, not the expected application SHA `2ffb36db...`.

Current main branch metadata: https://github.com/takatakca/BMBD.CA/tree/main  
Expected application commit: https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f

## 2. Fresh public GET-only evidence

Existing isolated [PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **open, draft, unmerged**. Its test source uses only unauthenticated HTTPS GET requests to both hosts, with redirects disabled. It does not log in, use credentials, submit POST requests, place orders, initiate payments, or write to production.

[CI #665 — attempt 4](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475) completed successfully. Both the quality/test job and PostgreSQL isolation job succeeded. The captured observation timestamp is **2026-12-15T17:32:35.910Z (12:32:35.910 EST)**.

| Host / path | HTTP | Observed result |
|---|---:|---|
| `bmbd.ca/healthz` | 200 | `status=ok`, service `bmbd`, served SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| `www.bmbd.ca/healthz` | 200 | Same status and same served SHA |
| Both homepages `/` | 200 | BMBD-branded title detected |
| Both `/api/public/clover-menu` | **503** | Items, categories and modifier groups unavailable (`null`) |
| Both `/api/mobile/v1/catalog` | 200 | 193 items; 17 categories |
| Both mobile checkout flags | — | `onlineOrdering=false`, `card=false`, `interac=false` |
| Both `/terms` | **404** | Terms page unavailable |
| Both `/checkout` | 200 | Page fetch only; no payment flow certified |
| Both `/menu` | 200 | Page fetch only |
| Both `/order` | 200 | Page fetch only; no order submission certified |

Exact-SHA verification remains failed: the public apex and www health endpoints both identify `fea42c0d...`, not `2ffb36db...`.

Snapshot workflow: https://github.com/takatakca/BMBD.CA/actions/runs/49565975475

## 3. Coolify secret-presence check — boolean only

[BMBD Coolify credential-presence audit #2, attempt 4](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed successfully. Its log timestamp is **2026-12-15T17:31:53.776Z (12:31:53.776 EST)** and reports:

```
BMBD_COOLIFY_API_TOKEN_PRESENT=false
No Coolify API call, no deployment, no token value printed.
```

This audit checks the named `BMBD_COOLIFY_API_TOKEN` Actions secret only. It does not expose a secret value and does not call Coolify. The deployment workflow's previous credential gate also recorded the unresolved missing-secret blocker for the supported Coolify credential names. The latest documentation-only deployment workflow skipped the production credential/deployment steps; it does not clear the blocker.

## 4. Delivery workflow status

[Deploy workflow #614](https://github.com/takatakca/BMBD.CA/actions/runs/49590772780) completed with workflow conclusion `success`, but it was a documentation-only path:
- CI/main confirmation and source-scope classifier succeeded.
- Coolify credential check, configuration synchronization, forced deployment, deployment observation, and exact live SHA proof were all **skipped**.
- The workflow explicitly recorded the documentation-only change without deploying production.

A successful workflow conclusion is not a successful production deployment.

## 5. Google Drive status

Google Drive / Google Docs plugin availability was rechecked during this pass:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Google Drive connection or write action is available in this session. No Drive note was written or claimed. This repository note is not a Drive mirror.

## 6. Outstanding NO-GO blockers

1. Production still serves `fea42c0d...` instead of the expected application revision `2ffb36db...` on both apex and www.
2. The boolean-only `BMBD_COOLIFY_API_TOKEN` check is false; authorized secret provisioning through the approved administrator process remains outstanding.
3. Clover public menu endpoint remains HTTP 503 on both hosts.
4. `/terms` remains HTTP 404 on both hosts.
5. Mobile catalogue flags still disable online ordering, card, and Interac.
6. HTTP 200 on `/checkout` or `/order` does not establish a functioning order/payment transaction; no transaction was attempted.
7. Google Drive remains disabled by administrator, preventing a Drive mirror note.

Required gates before any LIVE certification: secure administrator-managed credential availability, owner-approved deployment of the authorized application revision, and independent exact-SHA verification on both public hosts; Clover, terms, and ordering/payment gates must also be resolved and rechecked.

## 7. Audit and signature limitation

GitHub branch metadata reports the preceding main commit `913c7f3...` as `verified=false`, reason `unsigned`. The available GitHub file-writing connection does not expose a GPG/Sigstore signing capability or signature payload. This note is an auditable repository commit, not a cryptographically signed attestation.

**Final decision: NO-GO. Do not declare 100% LIVE or write TAKATAK_DONE.**
