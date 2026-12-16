# BMBD — Fleet supervisor checkpoint (read-only)

**Checkpoint:** 2026-12-15 11:15 EST supervisor pass; freshest verification captured 11:31:50 EST  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — NOT 100% LIVE**

This is a documentation-only checkpoint. No production site, application code, DNS, Coolify, Clover, checkout, ordering, payment, customer order, secret, account setting, merge, reset or logout was changed/performed. All public probes below are unauthenticated GET requests only.

## 1. Current GitHub main and delivery

- Current main before this checkpoint: [f23003e1bcf7fe82ff0a6ee7cb5bdfc3576dc5cb](https://github.com/takatakca/BMBD.CA/commit/f23003e1bcf7fe82ff0a6ee7cb5bdfc3576dc5cb).
- Current application commit in main history: [2ffb36db5ccb9792fe95d9fffa7975011ba1751f](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f).
- Main CI #666: [SUCCESS](https://github.com/takatakca/BMBD.CA/actions/runs/49582630805) — typecheck/lint/security and order/brand tests/build, plus PostgreSQL isolation job, both passed.
- Deploy workflow #611: [SUCCESS AS A WORKFLOW, PRODUCTION DEPLOYMENT SKIPPED](https://github.com/takatakca/BMBD.CA/actions/runs/49582825564). Source-scope classifier explicitly reported root-level Markdown/documentation-only changes and no production deployment required.
- Follow-up deploy workflow #612: [SKIPPED](https://github.com/takatakca/BMBD.CA/actions/runs/49583072964) for main SHA `f23003e...`. No deployment was performed.
- This checkpoint file is another root-level Markdown note only; it does not change application code.

## 2. Fresh public HTTP evidence

The latest completed attempt of the existing test-only [PR #86](https://github.com/takatakca/BMBD.CA/pull/86) is attempt 3 of [CI #665](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475). The test job and PostgreSQL job both completed successfully. Its timestamped snapshot was **2026-12-15T16:31:50.482Z (11:31:50 EST)**.

The PR remains open/draft and unmerged. The test source performs unauthenticated HTTPS GET requests only to both canonical hosts, does not follow redirects, uses no credentials, and submits no POST/order/payment.

| Host / path | HTTP | Fresh observation |
|---|---:|---|
| `bmbd.ca/healthz` | 200 | `status=ok`, service `bmbd`, SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| `www.bmbd.ca/healthz` | 200 | `status=ok`, service `bmbd`, same SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3` |
| Both homepages | 200 | BMBD-branded page title detected |
| Both `/api/public/clover-menu` | 503 | `items=null`, categories/modifier groups unavailable |
| Both `/api/mobile/v1/catalog` | 200 | 193 items; 17 categories |
| Both mobile catalog checkout flags | — | `onlineOrdering=false`, `card=false`, `interac=false` |
| Both `/terms` | 404 | terms route unavailable |
| Both `/checkout` | 200 | page fetch only; not proof of a working payment journey |
| Both `/menu` | 200 | page fetch only |
| Both `/order` | 200 | page fetch only; not proof of order submission |

**Exact-SHA release gate remains failed:** both public health endpoints serve `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, not main application commit `2ffb36db...` or current main `f23003e...`.

## 3. Fresh Coolify secret-presence evidence

[Boolean-only credential check #2, attempt 3](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed successfully at **2026-12-15T16:31:10.723Z (11:31:10 EST)** and reported:

```
BMBD_COOLIFY_API_TOKEN_PRESENT=false
No Coolify API call, no deployment, no token value printed.
```

No secret value was accessed, emitted, copied, or changed.

The last active deployment gate's exact blocker remains:

```
Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.
```

The latest documentation-only deploy workflows skipped the production credential/deployment steps; they do not clear this blocker.

## 4. Google Drive state

Plugin discovery was repeated for Google Drive / Google Docs. The result remains:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Google Drive connection/action is available to write the requested mirror note. No Drive update is claimed. The existing BMBD finalization package remains in the ChatGPT Files Library, not in Google Drive.

## 5. Remaining blockers

1. Authorized repository administrator must resolve the missing least-privilege Coolify Actions credential through the approved secret-management process.
2. Owner-authorized production deployment of the approved application revision remains outstanding.
3. Both apex and www must serve the exact approved application SHA, independently rechecked after deployment.
4. Clover feed is still HTTP 503 on both public hosts.
5. Terms route is still HTTP 404 on both public hosts; approved legal content and route publication are required.
6. Online ordering, card and Interac remain disabled; checkout/order page HTTP 200 does not certify successful transactions.
7. Google Drive remains disabled by admin, preventing a Drive mirror update.

## 6. Signature and audit limitations

The GitHub file-writing connector creates commits but does not expose GPG/Sigstore signing or a signature payload. The current preceding main commit `f23003e...` is reported by GitHub as `verified=false`, reason `unsigned`. This checkpoint must not be represented as cryptographically signed. It is an auditable repository note, not a signed attestation.

A cryptographic signature requires an authorized maintainer's signing key and signing-capable Git workflow, neither of which is available in this session. No signature/key material was requested or handled.

**Final decision: NO-GO. Do not write TAKATAK_DONE.** The latest fresh public snapshot and secret-presence check both confirm the blockers above.
