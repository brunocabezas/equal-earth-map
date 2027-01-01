# fix/card-width

- **Goal:** let the text and numbers in the place card use the full width of the card.
- **Status:** ready for review. Stacked on `feat/bar-icon-size`.

## Decisions

- 2027-01-01: only the title makes room for the close button. Before, the whole card kept 36px free on that side (56px in Pair on phones), and the title kept another 32px.
- 2027-01-01: the card's sides are 16px, or 17px on touch. That is the least that keeps a 44px button inside the card with its cross ending where the numbers end.
- 2027-01-01: the focus ring of the close button is a 28px circle around the cross. Around the whole button, it ran over the text below and was cut off at the card's edge.

## Done

- The numbers, the text and the cross end at the same place, with the same space on both sides of the card.
- In Pair on phones, the card is narrower and covers less of the map.
- The place card and About share one rule for the position of the cross.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium, 896 cards (seven languages, 8 window sizes, mouse and touch, Overlay and Pair, three countries and a city): rows use the full width, the cross ends within 1px of the numbers, the title stays clear of the button, and the focus ring touches no text.
- 392 map layouts with no overlaps or clipped text. The search, Pair and comparison switch checks pass.

## Open questions / follow-ups

- None.
