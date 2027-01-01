# feat/remove-footer-strip

- **Goal:** Remove the dark strip under the map on phones and on desktop, and keep its credits behind the info icon.
- **Status:** ready for review

## Decisions

- 2027-01-01: The credits move into About instead of a second "i" on the map. About is already an info icon in the night bar on every width and already credited the wall maps and Natural Earth. colonial-present needs its own credits button because its map tiles require visible attribution; Natural Earth is public domain.
- 2027-01-01: At 360px and below, and in short landscape, the globe mark is the only brand sign in the bar. The name used to show in the strip there. The mark still links home and keeps its accessible name.

## Done

- The map runs to the bottom edge at every width. Phones gain 32px of map height.
- About credits the Equal Earth projection to Šavrič, Patterson & Jenny in all seven languages. The English page without JavaScript does too.
- The legend and the Africa / Americas / Pacific pills keep clear of the home indicator on wide touch screens, which the strip used to do.

## Verification

- `bun run check` and `bun run build` pass.
- Checked at 320, 375, 721, 667×375, and 1440, plus Arabic, Russian, and comparison off at 320. No horizontal scroll.
- Greenland card at 320, 667×375, and 1440 sits where it does on `master`.
- With a 34px bottom inset, bottom chrome stays above it at 375 and 768.
- After rebasing on #37: overlay, morph, and pair checked at 320 and 375, morph and pair at 1440, and morph at 667×375 and 721. Nothing is cut off at the bottom edge.

## Open questions / follow-ups

- None.
