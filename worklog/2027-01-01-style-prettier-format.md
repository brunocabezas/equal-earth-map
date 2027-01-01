# style/prettier-format

- **Goal:** format the repo with Prettier and make `check` run `format:check`.
- **Status:** ready for review

## Decisions

- 2027-01-01: Format after #53 landed. `.impeccable/` stays out of Prettier, like `dist/` and `vendor/`.
- The home page JSON-LD hash in the CSP changes when Prettier rewrites that script.

## Done

- Prettier wrote the source, docs, and scripts that were off style.
- `bun run check` now runs `format:check`, lint, and typecheck.
- The CSP hash matches the rewritten JSON-LD block.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- Headless Chrome: home, Arabic, JS-off, and 404 still load at 320px, 375px, and desktop, with no CSP errors.

## Open questions / follow-ups

- Open PRs that touch the same files will need a rebase after this lands.
- Submit the sitemap in Search Console after the next release (issue #31). Production still serves `lastmod` `2026-12-31`.
