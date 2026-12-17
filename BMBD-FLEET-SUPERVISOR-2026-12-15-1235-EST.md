# BMBD — Fleet supervisor continuation checkpoint

**Pass:** 2026-12-15 12:15 EST, resumed at approximately 12:35 EST  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Disposition:** **NO-GO — NOT 100% LIVE**

This is an append-only, documentation-only checkpoint. It records the latest accessible GitHub state and the latest completed public GET-only snapshot. During this continuation, the public web reader could not open the BMBD API URLs directly, so the 12:32:35 EST CI snapshot below remains the latest completed public probe; it is not represented as a new 12:35 probe.

No production code, DNS, Coolify, Clover, checkout, ordering, payment, customer order, secret, account state, or production configuration was changed. No merge, deployment, purchase, upgrade, credits, email, external send, reset, logout, account addition, code entry, or password handling was performed. No operational approval card appeared.

## 1. Current GitHub main and application delta

- Current main read-back: `909f88510fd5cc5373b531e85f78bd156cf4bf98`, commit message `docs(bmbd): append 12:15 EST fleet supervisor live checkpoint`.
- Expected application commit remains `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Compare expected application commit → current main: 4 commits ahead, 0 behind; every changed path is root-level documentation/checkpoint material. No application source file is in the compare result.
- Main CI #668, run associated with current documentation checkpoint: both quality/build and PostgreSQL isolation jobs SUCCESS.
- Deploy workflow #616, for current main: workflow conclusion SUCCESS only because the documentation-only classifier succeeded. Coolify credential check, synchronization, forced deployment, Coolify observation and exact-SHA LIVE proof were all SKIPPED. This is not a production deployment.
- Current branch metadata reports the main commit unsigned (`verified=false)); this note is an auditable GitHub record, not a cryptographically signed attestation.

Links:
- [Current main](https://github.com/takatakca/BMBD.CA/tree/main)
- [Current main commit](https://github.com/takatakca/BMBD.CA/commit/909f88510fd5cc5373b531e85f78bd156cf4bf98)
- [Main CI #668](https://github.com/takatakca/BMBD.CA/actions/runs/49603941228)
- [Documentation-only Deploy #616](https://github.com/takatakca/BMBD.CA/actions/runs/49604127050)

## 2. Latest completed public probe (not re-probed in this continuation)

Existing isolated [PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains OPEN / DRAFT / TEST ONLY / UNMERGED. Its latest available GET-only run was CI #665, run [49565975475](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475), attempt 4. Observation time: **2026-12-15T17:32:35.910Z (12:32:35.910 EST)**.

Both apex and www results were identical:
- `/healthz`: HTTP 200, service bmbd, served SHA `fea42c0d65ad962fe8734bd994b183201f8bbcb3`; this is not expected application SHA `2ffb36db...`.
- `/api/public/clover-menu`: HTTP 503; no live items/categories/modifier groups returned.
- `/api/mobile/v1/catalog`: HTTP 200; 193 items, 17 categories; `onlineOrdering=false`, `card=false`, `interac=false`.
- `/terms`: HTTP 404.
- `/`, `/menu`, `/order`, `/checkout`: HTTP 200 page reads only; no checkout, order submission or payment was tested.
- The CI source describes anonymous HTTPS GET requests, no credentials, no POST, and no transaction.

Direct endpoint opens through the web reader failed during the continuation. This tool limitation is not new evidence of an outage and does not supersede the timestamped CI snapshot above.

## 3. Coolify credential — latest boolean-only evidence

The latest available boolean-only check is workflow [BMBD Coolify credential presence #2](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394), completed at **2026-12-15T17:31:53.776Z (12:31:53.776 EST)**:

```
BMBD_COOLIFY_API_TOKEN_PRESENT=false
No Coolify API call, no deployment, no token value printed.
```

The job log confirms the only environment value used for this check was `PRESENT: false`; it does not read or print a token. The active deployment gate's exact blocker from prior failing run [CD #598](https://github.com/takatakca/BMBD.CA/actions/runs/49545105341) remains:

```
Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.
```

Because the required credential is absent, deployment sync/queue/observation cannot safely proceed. No attempt was made to bypass the credential gate, read secrets, or call Coolify.

## 4. PR status

- [PR #75](https://github.com/takatakca/BMBD.CA/pull/75): OPEN, DRAFT, TEST ONLY, UNMERGED. This is not a release candidate and must not be merged as a deployment workaround.
- [PR #83](https://github.com/takatakca/BMBD.CA/pull/83): CLOSED / MERGED at 2026-12-15T12:54:28Z. Its French-first metadata change is already represented in application history at `2ffb36db...`; that code is not proven live because production still serves `fea42c0d...`.
- [PR #86](https://github.com/takatakca/BMBD.CA/pull/86): OPEN, DRAFT, GET-only public snapshot tooling, UNMERGED.

## 5. Source-level diagnosis of remaining application blockers

### Clover feed HTTP 503

Current source path:
- [Public Clover menu route](https://github.com/takatakca/BMBD.CA/blob/909f88510fd5cc5373b531e85f78bd156cf4bf98/src/routes/api/public/clover-menu.ts) calls `fetchLiveInventory()`; when it returns null, the route intentionally responds HTTP 503 with `Live Clover menu unavailable`.
- [Clover server API](https://github.com/takatakca/BMBD.CA/blob/909f88510fd5cc5373b531e85f78bd156cf4bf98/src/lib/integration/providers/clover/api.server.ts) first requires the merchant ID and REST token. If missing, it returns null with an internal bounded event `inventory_read_config_missing_config_0`.
- If configured, the function requires all three Clover reads to complete successfully and return valid, complete payloads: `items` (expanded categories and modifier groups), `modifier_groups` (expanded modifiers), and `categories`. Any non-200/no-response, invalid payload, or pagination-limit condition causes the complete inventory to return null and the public endpoint to fail closed.
- [Clover server config](https://github.com/takatakca/BMBD.CA/blob/909f88510fd5cc5373b531e85f78bd156cf4bf98/src/lib/integration/providers/clover/config.server.ts) names `CLOVER_MERCHANT_ID` and `CLOVER_API_TOKEN` (fallback `CLOVER_API_KEY`) for REST inventory. This checkpoint did not read any value.
- Exact underlying cause of the current 503 is **not isolated** from public evidence. An authorized maintainer must inspect the sanitized internal integration events for missing config versus no response / HTTP error / invalid payload / pagination limit. Do not expose secrets, merchant identifiers, response bodies or customer data in chat.

### Terms route HTTP 404

- Current `src/routes` listing has no terms/legal route file, and generated `src/routeTree.gen.ts` has no `/terms` route.
- `site-legacy/mentions-legales.html` is legacy material; it is not approved current Terms of Sale.
- The current LOI25/legal preassessment is explicitly not final or approved. No terms wording, party identity, privacy responsibility or legal address was invented or published. A competent owner/legal approval and verified corporate details are required before implementing/publishing the terms route.
- Do not use a successful page HTTP status as proof that lawful terms or consent capture exists.

## 6. Google Drive

A fresh plugin discovery in the immediately preceding supervisor pass returned:
- `status=DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Google Drive write action is available. No Drive note was written and no Drive read-back is claimed. The GitHub note is not a Drive mirror.

## 7. Required safe path to LIVE

1. An authorized repository administrator provisions the least-privilege Coolify Actions credential through the approved secret-management interface; never paste or reveal the value.
2. Matt/owner provides explicit operational approval for the production deployment. No operational approval card was present in this pass.
3. An authorized maintainer resolves Clover using only sanitized internal error categories and verifies all three inventory reads.
4. Owner/legal authority approves current legal terms, party identity and privacy details; only then can a real `/terms` route and required consent handling be implemented.
5. After approved deployment, independently verify apex and www serve the exact approved application SHA; verify Clover HTTP 200 and correct inventory; verify terms HTTP 200 and reviewed content; verify feature flags and any checkout/order journey only in a controlled approved test environment that cannot create real customer transactions without consent.

**Final decision: NO-GO — not 100% LIVE. Do not declare TAKATAK_DONE.**

Audit attribution: ChatGPT assistant, automated GitHub source and workflow review. Not a personal signature, owner authorization, merchant attestation or legal opinion.
