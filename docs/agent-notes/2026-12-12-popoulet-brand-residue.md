# Po Poulet — alias brand isolation patch

Date: 2026-12-12 (EST)  
Repository: `takatakca/BMBD.CA`  
Production alias: `popoulet.ca` / `www.popoulet.ca`

## Before

- Production attribution was established by the earlier direct Taktak probe: both Po Poulet hosts returned HTTP 200 on `/healthz` with `service=bmbd` and commit `2d547be0f50e200a4da926d0d208ee5696ef772a` (2026-12-12 04:19 EST). This confirms that BMBD.CA, not POPOULET.CA PR #2, is the serving application.
- POPOULET.CA PR #2 remains an independent draft candidate; it is not the current production source and is not being merged as a substitute.
- The public Po Poulet homepage still visibly showed the BMBD call label, BMBD's branded Google route/review content and both NDG and Saint-Léonard location context. The current BMBD main code already says: “Po Poulet: Saint-Léonard only. Po Poulet NDG is never linked or mentioned.”
- BMBD main before this patch: `e6af189d69385bc9b671c9ad243a45e4f9f13784`. Main CI push run `49012534430` was COMPLETED/SUCCESS with both PostgreSQL and TypeScript/lint/test/build jobs green. PR #42, #45 and #47 were already merged.

## Change prepared in this branch

Branch: `taktak/popoulet-remaining-brand-residue-2026-12-12`, based on the main SHA above.

- Homepage location section now resolves the active brand's declared kitchen instead of the shared persisted BMBD selection.
- Franchise maps use a street-only query; BMBD's Google listing/review URLs, ratings and map attribution are not inherited by another brand.
- The Google review band is BMBD-only.
- `/locations` metadata and visible location cards are generated from the active brand's declared kitchens.
- `/locations/:slug` refuses locations not declared for the current brand, uses brand-specific title/schema text, street-only map URLs and only that brand's active marketplace links.
- Added regression tests that enforce the Popoulet Saint-Léonard-only policy and prevent reintroducing BMBD Google/location residue.

## During / after CI

These changes are isolated to front-end brand presentation and route filtering. No database migration, Clover write, merchant update, purchase, payment, test order, account change, secret change, DNS change or Coolify call is part of this patch.

## External gates still open

- Coolify application for the serving app: `td7hwku7bjyfq5gb82fotapc`. The BMBD deployment workflow fails closed before Coolify calls unless the owner/admin supplies the repository Actions secret `BMBD_COOLIFY_API_TOKEN`, scoped to that app. Matt must enter/provision it himself; it must never be put in chat or notes.
- The deployed app must then be built and verified against its exact main SHA. This PR does not trigger a production deploy until it is merged and the secret is present; no deployment is claimed here.
- Clover live menu/payment variables and MFA remain owner-operated. No test payment.
- Loi 25 delegation, approved EFVP and approved FR/EN terms remain owner/legal documents.
- Google Drive is `DISABLED_BY_ADMIN / NOT_AVAILABLE`; no Drive read/write tool is available in this session. GitHub notes are updated; no mirror write to Drive is claimed.

Signed: ChatGPT (assistant, delegated project session) — 2026-12-12 EST.
