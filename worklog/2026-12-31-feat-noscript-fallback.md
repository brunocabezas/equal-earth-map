# feat/noscript-fallback

- **Goal:** give a readable page when JavaScript is off, instead of a blank map and an endless loading line.
- **Status:** ready for review

## Decisions

- 2026-12-31: the canvas atlas still needs JavaScript. The fallback is About text plus wall-map downloads.

## Done

- Added a `<noscript>` article with the About notes, the UN vote, and both wall-map links.
- Hid the loading line and empty map chrome when script is off.

## Verification

- `bun run check` passes.
- Playwright with JavaScript off: fallback article, wall-map links, no loading line; no horizontal scroll at 320px.
- With JavaScript on, the fallback is absent and the atlas still loads.

## Open questions / follow-ups

- A static Equal Earth image on the no-JS page, if we want a picture without the 4 MB wall map.
