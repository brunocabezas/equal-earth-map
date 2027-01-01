# fix/measure-marks

- **Goal:** line up the marks in the place card with their text, with a clearer icon for the size difference.
- **Status:** ready for review. Stacked on `feat/pair-drag-zoom`.

## Decisions

- 2027-01-01: the difference row uses a square with its width and height marked. Two other ideas were drawn at 16px: "m²" blurred and suggests an area, while the row shows a ratio; a striped square looked like the Mercator swatch above it.
- 2027-01-01: the icon is drawn for this site in its own line style. Nothing was copied from a stock icon.

## Done

- Every mark centers on the first line of its label. The icon sat 2.5px too low and the swatches 0.5px too high.
- The three rows have the same height.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium: marks are within 0.5px of the middle of the line at 320, 375 and 1280px, also with a label on two lines (Russian) and right to left (Arabic). 392 layouts with no overlaps or clipped text.

## Open questions / follow-ups

- None.
