# feat/phone-map-controls

- **Goal:** on phones, keep the comparison control and the legend out of the place card's way.
- **Status:** ready for review. Stacked on `fix/compare-switching`.

## Decisions

- 2027-01-01: up to 720px, the legend and the Mercator switch (or the Morph slider) share one card at the bottom, beside the zoom buttons. The place card has the top to itself. Wider screens keep the control top-left and the legend bottom-left.
- 2027-01-01: the control sits under the legend line, so it doesn't move when that line goes away.
- 2027-01-01: that card drops the two swatch rows. The line of text says the same, and the switch carries the stripes swatch.
- 2027-01-01: in Pair on a phone, the place card keeps only the name and the difference. The full card covered the Mercator half.
- 2027-01-01: the names in Pair moved to the side away from the place card.

## Done

- The switch card is 36px tall instead of 54 (44 instead of 70 on touch screens), with a tap area of at least 44px. Its own padding was overridden by the general panel rule.
- The Morph slider runs the full width of the card on phones.
- On a phone held sideways, the place card fits above the bottom edge.
- `DESIGN.md` describes the control on the map. It still placed it in the night bar.

## Verification

- `bun run check` and `bun run build` pass.
- 210 layouts in headless Chromium: seven languages, five sizes (320, 360, 375, 740x360, 1280), six states. Looked for overlaps, clipped text, sideways scroll and tap height.

## Open questions / follow-ups

- None.
