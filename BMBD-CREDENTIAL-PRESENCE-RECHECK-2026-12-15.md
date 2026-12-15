# BMBD Coolify credential presence re-check — 2026-12-15

Read-only trigger note. This commit exists only to execute the branch's boolean-only GitHub Actions workflow again.

- Scope: test only whether `BMBD_COOLIFY_API_TOKEN` is non-empty in Actions.
- The workflow must print only `BMBD_COOLIFY_API_TOKEN_PRESENT=true|false`.
- No token value, no Coolify API request, no deployment, no configuration mutation.
- Triggered after a fresh CD review found the latest main CD runs (#602–#605) skipped as documentation-only and the last application CD attempt (#598) failed at the credential check.
- Do not merge this branch or deploy it.
