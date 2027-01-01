# perf/one-language-defer-places

- **Goal:** Load one language file per visit, hold `places.json` until search or cities need it, and record a phone Lighthouse run.
- **Status:** ready for review

## Decisions

- 2027-01-01: Each page loads `/dist/i18n/<lang>.js` and the shared `i18n.js` runtime. Language switch already navigates, so one pack is enough.
- 2027-01-01: `places.json` loads when search opens or the cities or labels layer is on. First view no longer waits for it.
- 2027-01-01: `check:size` counts the largest language pack, and first-view data no longer includes places. JS allowance is 75 KB; data allowance is 300 KB.
- 2027-01-01: Phone Lighthouse stays under the guideline Performance 90 because drawing and measuring the atlas still dominates Total Blocking Time. Accessibility, Best Practices, and SEO are 100.

## Done

- Split the seven language packs out of `src/i18n.ts`.
- Stamp the matching pack on generated language and country pages, including after a hashed rebuild.
- Defer city data until search, cities, or labels need it.
- Record phone Lighthouse on Slow 4G and 4× CPU.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- First view loads one language pack and does not fetch `places.json`. Search finds Paris. The cities layer loads places. Switching to Spanish loads only the Spanish pack.
- Home checked at 320px, 375px, and desktop width.
- Lighthouse mobile, three runs: Performance 70–76, Accessibility 100, Best Practices 100, SEO 100. FCP 1.5–2.3 s, LCP 1.5–2.3 s, CLS 0.002, TBT 1.1–1.5 s. First view made 20 requests and skipped `places.json`.

## Open questions / follow-ups

- Search Console sitemap submit stays on #31 until the next release.
- Domain move stays on #34.
- Lighthouse Performance is still under 90, mainly from atlas Total Blocking Time on a slowed phone CPU.
