# BMBD — Fleet supervisor continuation checkpoint (15:27 EST)

**Date:** 2026-12-15 (America/Toronto)  
**Latest public observation:** 2026-12-16T01:27:11.155Z = 2026-12-15 20:27:11.155 EST  
**Latest Coolify presence-only observation:** 2026-12-16T01:26:32.765Z = 2026-12-15 20:26:32.765 EST  
**Repository:** [takatakca/BMBD.CA](https://github.com/takatakca/BMBD.CA)  
**Decision:** **NO-GO — not 100% LIVE.**

This is an append-only checkpoint of verified read-only state and outstanding owner/admin actions. The only reruns in this pass were the existing GET-only surface snapshot test and the existing boolean-only Coolify credential-presence audit. No deployment, merge, reset, account/permission change, DNS/Coolify/Clover/database mutation, checkout, order, payment, purchase, email, or external send was performed. No secret value was read or copied. No administrator or owner gate was bypassed.

## 1. Fresh public GET-only snapshot — attempt 11

Existing test-only [CI #665, attempt 11](https://github.com/takatakca/BMBD.CA/actions/runs/49565975475) completed **SUCCESS**:
- Quality/build/test job: success.
- PostgreSQL schema/tenant isolation job: success.
- The source test was read from `test/bmbd-full-surface-readonly-final-20261215`. It explicitly uses unauthenticated GET requests, manual redirect handling and no POST/PUT/PATCH/DELETE, no login, secrets, orders, payments or production writes.
- Snapshot emitted at **2026-12-16T01:27:11.155Z (15:27:11.155 EST)**.

| Public path | `bmbd.ca` | `www.bmbd.ca` |
|---|---:|---:|
| `/healthz` | HTTP 200 | HTTP 200 |
| Service | `bmbd`, status `ok` | `bmbd`, status `ok` |
| Served commit | `fea42c0d65ad962fe8734bd994b183201f8bbcb3` | Same SHA |
| `/api/public/clover-menu` | **HTTP 503** | **HTTP 503** |
| Clover items/categories/modifier groups | null | null |
| `/api/mobile/v1/catalog` | HTTP 200 | HTTP 200 |
| Catalogue | 193 items / 17 categories | 193 items / 17 categories |
| `onlineOrdering` | false | false |
| `card` | false | false |
| `interac` | false | false |
| `/terms` | **HTTP 404** | **HTTP 404** |
| `/` | HTTP 200 | HTTP 200 |
| `/checkout`, `/menu`, `/order` | HTTP 200 page reads only | HTTP 200 page reads only |

HTTP 200 on checkout/order is only page retrieval, not a successful transaction or order proof. No submission or payment was attempted.

## 2. Exact application revision and current repository head

- Expected application SHA from merged PR #83: `2ffb36db5ccb9792fe95d9fffa7975011ba1751f`.
- Main at the beginning of this pass: `1b21abe7b7d9b40792c2be9a143bf2e902486c1a`.
- Both public hosts still serve: `fea42c0d65ad962fe8734bd994b183201f8bbcb3`.
- Public SHA is not the expected application SHA.
- Compare expected application SHA `2ffb36db...` to main before this checkpoint: 10 commits ahead, 0 behind; all 15 changed paths are root-level Markdown documentation/status files, not application source.
- GitHub reports main as `verified=false`, reason `unsigned`.

References:
- [Expected application commit](https://github.com/takatakca/BMBD.CA/commit/2ffb36db5ccb9792fe95d9fffa7975011ba1751f)
- [Main before this checkpoint](https://github.com/takatakca/BMBD.CA/commit/1b21abe7b7d9b40792c2be9a143bf2e902486c1a)
- [Main branch](https://github.com/takatakca/BMBD.CA/tree/main)

## 3. Coolify credential presence — attempt 11

Existing boolean-only audit [workflow #2, attempt 11](https://github.com/takatakca/BMBD.CA/actions/runs/49565048394) completed **SUCCESS**. Exact executed log:
- `PRESENT: false` at `2026-12-16T01:26:32.7496328Z`;
- `BMBD_COOLIFY_API_TOKEN_PRESENT=false` at `2026-12-16T01:26:32.7655027Z` (15:26:32.765 EST);
- `No Coolify API call, no deployment, no token value printed.`

No token was read, printed, copied, or altered. This result does not permit a Coolify API call.

## 4. Existing application release attempt and workflow design

The merged application commit `2ffb36db...` already has a successful main CI:
- [CI #654](https://github.com/takatakca/BMBD.CA/actions/runs/49544739545): **SUCCESS**, 2/2.

Its associated application release attempt:
- [Deploy #598](https://github.com/takatakca/BMBD.CA/actions/runs/49545105341): **FAILURE**.
- Exact log error: `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
- All three candidate secret environment values in the job were empty.
- No Coolify config synchronization or deployment call succeeded.
- The always-run public proof failed because `bmbd.ca` never served expected SHA `2ffb36db...`; last observed health SHA was `fea42c0d...`.

Workflow source `.github/workflows/deploy-bmbd-coolify.yml` was read:
- Deploy is triggered only after a successful `PPPMTL CI` workflow run for a `push` to `main`.
- It has no `workflow_dispatch` trigger.
- It classifies root-level Markdown-only commits as documentation-only, and intentionally skips all production actions for them.
- Therefore new documentation commits or manual CI dispatches are not a way around the missing release credential. The existing failed application run #598 is the appropriate candidate to rerun only **after** the repository administrator provisions the approved secret and the owner explicitly authorizes release.

Most recent documentation-only pipeline before this checkpoint:
- [CI #674](https://github.com/takatakca/BMBD.CA/actions/runs/49638728546): **SUCCESS** on documentation commit `1b21abe...`.
- [Deploy #628](https://github.com/takatakca/BMBD.CA/actions/runs/49638912820): workflow conclusion **SUCCESS**, but source-derived menu proof, secret check, Coolify synchronization, deployment queue, deployment observation and exact live SHA proof were all **SKIPPED**. Only documentation-only recording succeeded. It was not a production deployment.

## 5. Pull request and Drive/admin state

[PR #86](https://github.com/takatakca/BMBD.CA/pull/86) remains **OPEN / DRAFT / UNMERGED**, with test-only head `41e450943c2a8fe6d68483877451656ce18126bb`. The latest REST response reports `mergeable=true`, `mergeable_state=clean`; no review submissions or review threads were found. Mergeability is not approval. Do not merge this test-only PR.

Google Drive discovery still reports:
- `DISABLED_BY_ADMIN`
- `installation_policy=NOT_AVAILABLE`
- `installed=false`

No Drive tool or connection is available in this session. No Drive read, write, or mirror is claimed. The Coolify plugin search found alternative hosts (Railway, Render, etc.), not an existing Coolify connector; changing hosting providers would be a different infrastructure project and was not attempted.

## 6. Exact next actions from the source runbooks

These gates require the appropriate repository administrator, Coolify operator, owner and legal authority; they cannot be supplied by a read-only session:

1. **GitHub repository administrator:** provision `BMBD_COOLIFY_API_TOKEN` as a repository Actions secret, containing a least-privilege Coolify token scoped only to BMBD app `td7hwku7bjyfq5gb82fotapc`. Never paste the token into chat, logs or notes.
2. **Authorized Coolify application operator:** verify/configure the runtime presence of `CLOVER_MERCHANT_ID`, `CLOVER_ECOMM_PRIVATE_KEY`, `CLOVER_WEBHOOK_SECRET`, `CLOVER_API_TOKEN` (or `CLOVER_API_KEY`), `DATABASE_URL` and `PPP_ORDER_ACCESS_SECRET`; verify migration state. No migration or runtime mutation was done in this pass.
3. **After credential provisioning and explicit owner release authorization:** rerun the failed application deployment job from [Deploy #598](https://github.com/takatakca/BMBD.CA/actions/runs/49545105341) for exact source SHA `2ffb36db...`. Require a successful deployment and independently verify exact SHA on both apex and www.
4. **Clover:** independently clear public feed HTTP 503; prove menu/feed HTTP 200 and expected inventory; verify mobile flags become intentionally enabled only after operational readiness. No Clover write or transaction is authorized by this note.
5. **Legal / privacy authority:** the existing `LOI25-PREASSESSMENT.md` is a draft, not an approved EFVP or legal opinion. The corporate signing authority is unresolved in the source note. Obtain the signed written delegation, approved final EFVP, validated data/vendor inventory and approved FR/EN Terms before creating/publishing a production `/terms` page.
6. **Google Drive administrator:** enable/authorize Drive integration before a Drive mirror can be written or read back.
7. **Authorized GitHub signer:** provide a normal signing-capable repository workflow using the maintainer's configured GPG/SSH/Sigstore identity; do not share or paste private signing keys into chat.

## 7. Signature and attribution status

- The available GitHub file-writing connector does not accept a GPG/SSH/Sigstore signature payload. GitHub currently reports commits created through it as `verified=false`, reason `unsigned`.
- No signing key or signature service is available in this session; none was requested or handled.
- **Textual attribution only:** GitHub repository account `takatakca`; checkpoint prepared with ChatGPT assistance. This is not a cryptographic signature, not a personal signature of Matt, and not owner, merchant or legal approval.

**Final decision: NO-GO — not 100% LIVE. Do not declare `TAKATAK_DONE`.** The concrete next priority is the administrator-managed Coolify Actions secret, followed by authorized runtime readiness and deployment; separate Clover, legal/terms, and Drive gates remain open.
