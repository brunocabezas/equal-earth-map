# chore/about-trust-hashed-assets

- **Goal:** Bring the remaining public-site guideline items: About trust lines, the phone Download exception, and hashed CSS and JS names.
- **Status:** ready for review

## Decisions

- 2027-01-01: About says the atlas is not an official map, gives the figure date and Natural Earth link, and names the CC0 licence on the country files.
- 2027-01-01: Phone Download stays in About. That exception is written in `AGENTS.md`.
- 2027-01-01: Build copies CSS and JS to hashed names and rewrites HTML. Source files stay unhashed. GitHub Pages still cannot send a long cache header.

## Done

- About trust lines in every language, including the JavaScript-off fallback.
- Phone Download exception in `AGENTS.md`.
- Hashed CSS and JS filenames at build and deploy.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- About checked at 320px, 375px, and desktop width, including Chinese and JavaScript off. Hashed CSS and JS load on the home page.

## Open questions / follow-ups

- Search Console sitemap submit stays on #31 until the next release.
- Domain move stays on #34.
