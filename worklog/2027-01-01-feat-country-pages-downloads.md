# feat/country-pages-downloads

- **Goal:** Bring the remaining public-site guidelines: country CSV/JSON downloads, pre-rendered language and country URLs, visitor/tech READMEs, and the smaller head and About gaps.
- **Status:** ready for review

## Decisions

- 2027-01-01: Generate language homes, country pages, and download files at build time. Keep Natural Earth source files committed; gitignore the generated HTML and country files so CI and deploy write them.
- 2027-01-01: Language lives in the path (`/`, `/es/`, …). A country has `/country/<slug>/` and `/<lang>/country/<slug>/`. View options stay in the query. Old `?lang=` and `?country=` links redirect.
- 2027-01-01: Country names stay in English in the files and on the pages, matching the atlas until translated place data exists. One CSV/JSON pair covers every language.
- 2027-01-01: About contact is the GitHub repository. No public email is invented.
- 2027-01-01: Keep `trueearthmap.com` on this branch. Domain PR #34 stays separate.
- 2027-01-01: On a phone the Download menu spans the top bar so it stays inside 320px. From `48em` it sits under the button.
- 2027-01-01: The phone Download menu is not ready, so the header button stays off below `45.0625em`. Country CSV and JSON sit at the top of About, and the phone bar stays one row.

## Done

- Header Download menu on wide screens, and country CSV and JSON at the top of About for phones.
- Place card Copy link, Copy JSON, and JSON download.
- Pre-rendered language homes and a page per country, with old query links redirected.
- Visitor README and `TECH_README.md`, with current screenshots.
- 404 description, share image with the site address and “Explore the map”, About contact, and a shorter English home description.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- Browser checks at 320px, 375px, and desktop: phone bar one row with downloads in About, desktop Download menu, France page, Spanish path, legacy `?lang=` redirect, About contact, and JavaScript off on a country page.

## Open questions / follow-ups

- Search Console sitemap submit stays on #31 until the next release.
- Domain move stays on #34.
