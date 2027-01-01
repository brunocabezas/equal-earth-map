# feat/pair-names-layers

- **Goal:** in Pair, say which map is which, and show the chosen layers on both.
- **Status:** ready for review. Stacked on `feat/search-commands`.

## Decisions

- 2027-01-01: "name the pair comparison" was read as naming the two maps. The names were there, at 12px beside the divider, and easy to miss. The menu still says "Pair" in English; the other languages already say "side by side".
- 2027-01-01: the names are page text, not canvas text, so they follow the reader's text size and screen readers find them.
- 2027-01-01: both halves show the same cities and rivers as the full map at the same zoom, so switching doesn't add or remove places.
- 2027-01-01: the short place card that phones use in Pair now also covers 721 to 1100px. The full card hid both names there.

## Done

- Cities, labels, lakes, rivers and the grid show in both halves.
- A city can be pointed at and chosen in either half. At world view the map stays; when zoomed in, it goes to the city.
- City names stay off the titles.
- A tap no longer opens a city whose dot isn't drawn. On phones at world view, with Cities on, that happened in Overlay too.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium: 39 checks of Pair (titles, each layer in each half, choosing cities, touch), 54 zoom, selection and drag checks, 91 search checks, 392 layouts in seven languages and eight sizes.
- Overlay and Morph with all layers on match the previous build pixel for pixel.

## Open questions / follow-ups

- With every layer on, the first switch to Pair takes about 0.9 s on a phone slowed down 4x (0.6 s before, without the layers). Covered by #42.
