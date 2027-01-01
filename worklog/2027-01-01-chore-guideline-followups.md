# chore/guideline-followups

- **Goal:** bring the remaining shared-guideline items that were waiting on CI, hosting, and a later pass.
- **Status:** ready for review

## Decisions

- 2027-01-01: One branch for `check:dist`, the live About version, CSP, JSON-LD `WebSite`, package script names, sitemap `lastmod`, and the stale lakes/rivers exception.
- The language bootstrap moved to `dist/lang-init.js` so the CSP can forbid inline scripts. The JSON-LD block stays inline and is hashed.
- Size limits in `check:size` keep the existing first-view exceptions, with the measured sizes written in `AGENTS.md`.
- `format` and `lint` scripts are in `package.json`. `check` runs lint and typecheck. A full Prettier pass would rewrite files that open branches also edit, so `format:check` is not in `check` yet.
- Axe found four WCAG issues on the current pages. The map stage needed a role, the brand and language controls needed names that include their visible text, and the 404 brand link needed a name at 320px.
- Browsers ignore `frame-ancestors` in a meta CSP, so that directive is left out and the host limit is written in `AGENTS.md`.

## Done

- CI runs `check:dist` after the build: gzip size, CSP hashes, and axe at 320px and desktop.
- The deploy job writes the live tag and commit into `version.js`. About shows both. The stamp is not committed.
- Home and 404 pages send a Content Security Policy in a `<meta>` tag. GoatCounter stays allowed.
- Home JSON-LD includes `WebSite`. Sitemap `lastmod` and `dateModified` are `2027-01-01`.
- Package scripts now include `dev`, `typecheck`, `check:dist`, `format`, and `lint`.
- `AGENTS.md` says lakes and rivers load only when those layers are on.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- Headless Chrome: atlas loads under the CSP, Arabic switches to RTL, About shows a stamped tag and commit, JS-off fallback still works, 320px / 375px / desktop layouts hold.

## Open questions / follow-ups

- Format the repo with Prettier in its own branch after the open domain and language work lands.
- Submit the sitemap in Search Console after the next release (issue #31).

## GitHub settings

- 2027-01-01: ruleset `Protect the default branch` is active. `master` squash-merges, requires the `check` job, and asks for no approvals. Force-push and deletion stay blocked.
