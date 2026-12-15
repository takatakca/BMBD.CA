# BMBD — Fleet supervisor continuation checkpoint (read-only)

**Pass:** continuation of 2026-12-15 12:15 EST Fleet Supervisor / Recheck Deployment Status  
**Latest public observation:** 2026-12-15T17:38:37.249Z (12:38:37.249 EST)  
**Latest secret-presence observation:** 2026-12-15T17:38:13.585Z (12:38:13.585 EST)  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — NOT 100% LIVE**

This checkpoint is documentation-only. The public verification used unauthenticated HTTPS GET only. It performed no production writes. No application code, environment, DNS, Coolify, Clover, checkout, ordering, payment, secret, account, customer record, or production deployment was changed. No purchase, email, external send, reset, logout, account addition, code entry, password handling, merge, or deployment was performed.

## 1. Main, expected application SHA, and release gate

- At the time of this check, `main` was `909f88510fd5cc5373b531e85f78bd156cf4bf98`, the previous Fleet Supervisor documentation-only commit.
- Expected application revision: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Both public health endpoints still serve `fea42c0d65ad962fe8734bd994b183201f8bbcb3`.
- Therefore the exact-SHA production gate remains failed on both apex and www.
- The main commit is reported by GitHub as `verified=false`, reason `unsigned`.

Main: https://github.com/takatakca/BMBD.CA/tree/main  
Expected application commit: https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f

## 2. Fresh public HTTP snapshot — attempt 5

The isolated test-only [PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **open, draft, and unmerged**. Its test source performs unauthenticated HTTPS GET requests only against both `bmbd.ca` and `www.bmbd.ca`, disables redirect following, and does not log in, use credentials, submit POST, place orders, or initiate payments.

[CI #665 — attempt 5](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475) completed successfully at 12:38:45 EST. Both the quality/test/build job and PostgreSQL isolation job passed. The public snapshot was observed at **2026-12-15T17:38:37.249Z (12:38:37.249 EST)**.

| Host / path | HTTP | Observation |
|---|---:|---|
| `bmbd.ca/healthz` | 200 | `status=ok`, service `bmbd`, served SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| `www.bmbd.ca/healthz` | 200 | Same service status and served SHA |
| Both homepages `/` | 200 | BMBD-branded homepage title detected |
| Both `/api/public/clover-menu` | **503** | Items, categories, modifier groups unavailable (`null`) |
| Both `/api/mobile/v1/catalog` | 200 | 193 items; 17 categories |
| Both mobile checkout flags | — | `onlineOrdering=false`, `card=false`, `interac=false` |
| Both `/terms` | **404** | Terms endpoint unavailable |
| Both `/checkout` | 200 | Page fetch only; no transaction/payment journey certified |
| Both `/menu` | 200 | Page fetch only |
| Both `/order` | 200 | Page fetch only; no order submission certified |

Snapshot workflow: https://github.com/takatakca/BMBD.CA/actions/runs/49565975475

## 3. Coolify secret-presence check — attempt 5, boolean only

[BMBD Coolify credential-presence audit #2, attempt 5](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed successfully. Its log at **2026-12-15T17:38:13.585Z (12:38:13.585 EST)** reported:

```
BMBD_COOLIFY_API_TOKEN_PRESENT=false
No Coolify API call, no deployment, no token value printed.
```

Only the presence boolean was evaluated. No secret value was requested, exposed, copied, or changed; no Coolify API call was made. The missing credential remains a production deployment blocker.

## 4. Deployment workflow status

The latest deployment workflow for main at the time of the prior documentation checkpoint was [Deploy #616](https://github.com/takatakca/BMBD.CA/actions/runs/49604127050), which concluded `success` as a workflow. Its steps show:
- CI/main confirmation and source-scope classification succeeded.
- Source-derived menu proof, Coolify credential check, Coolify synchronization, deployment queue, deployment observation, and exact live SHA proof were all **skipped**.
- The workflow recorded a documentation-only change without deploying production.

Do not interpret a successful documentation-only workflow as a production deployment. The latest snapshot attempt was a pull-request test on draft PR #86, not a production deployment.

## 5. Google Drive

Google Drive was rechecked:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No connected Drive action is available. No Drive mirror note was created or claimed. This GitHub record is not a Drive mirror.

## 6. Remaining NO-GO blockers

1. Apex and www serve `fea42c0d...`, not expected application SHA `2ffb36db...`.
2. `BMBD_COOLIFY_API_TOKEN_PRESENT=false`; administrator-managed secret provisioning remains outstanding.
3. Clover public menu remains HTTP 503 on both hosts.
4. `/terms` remains HTTP 404 on both hosts.
5. Online ordering, card, and Interac flags remain false on both mobile catalog responses.
6. HTTP 200 on `/checkout` or `/order` certifies only page fetches, not working order or payment transactions.
7. Drive remains disabled by administrator, so a Drive mirror update is not possible.

Before any LIVE certification, the authorized production deployment must be completed and both public hosts must independently report the approved exact application SHA; Clover, terms and order/payment gates must also be resolved and rechecked.

## 7. Signature limitation

The GitHub file-writing connector does not expose GPG/Sigstore signing or a signature payload. GitHub reports the preceding main commit as `verified=false`, reason `unsigned`. This is an auditable repository note, not a cryptographically signed attestation.

**Final decision: NO-GO. Do not declare 100% LIVE or write TAKATAK_DONE.**
