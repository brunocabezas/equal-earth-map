# fix/measure-marks

- **Goal:** line up the icons in the place card and About with their text, with a clearer icon for the size difference.
- **Status:** ready for review. Stacked on `feat/pair-drag-zoom`.

## Decisions

- 2027-01-01: the difference row uses a square with its width and height marked. Two other ideas were drawn at 16px: "m²" blurred and suggests an area, while the row shows a ratio; a striped square looked like the Mercator swatch above it.
- 2027-01-01: the icon is drawn for this site in its own line style. Nothing was copied from a stock icon.
- 2027-01-01: the first version centered the icon's box on the line, and it still looked low, because the square sits at the bottom of the icon. Marks are now placed by what is drawn: level with the capitals, with the square ending where the swatches end.
- 2027-01-01: the close button takes its position from the card's own padding and title height, so the two can't drift apart. Its size is one value for the whole site.
- 2027-01-01: line heights in the card are whole pixels. At 15.6px the icon fell between pixels and blurred on ordinary screens.

## Done

- The marks of all three rows are level with their labels.
- The close cross is level with the title, on phones and wide screens. It was 5px low on phones.
- In About, the cross is level with the title's first line and ends where the text ends.
- The card has 12px above and below, instead of 8 and 10.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium, measured on what is drawn: the cross is within 0.7px of the title's capitals at 320, 375, 721 and 1280px, with mouse and touch, in English, Russian and Arabic. The Arabic About title has no capitals, so that one was checked by eye.
- 392 layouts with no overlaps or clipped text.

## Open questions / follow-ups

- None.
