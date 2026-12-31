# fix/sitemap-lastmod

- **Goal:** set the homepage sitemap `lastmod` to the current homepage change date.
- **Status:** ready for review

## Decisions

- 2026-12-31: `lastmod` is `2026-12-31`, the date of the later homepage, SEO, and accessibility merges. Language URLs stay `?lang=` with canonical `https://trueearthmap.com/`.

## Done

- Updated `sitemap.xml` `lastmod` from `2026-09-20` to `2026-12-31`.

## Verification

- `bun run check` and `bun run build` pass.

## Open questions / follow-ups

- Submit `https://trueearthmap.com/sitemap.xml` in Search Console after the next release, then inspect the homepage.
- JSON-LD `dateModified` in `index.html` is still `2026-09-20`.
