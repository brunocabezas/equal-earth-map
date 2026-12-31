# refactor/mobile-first-css

- **Goal:** Make `styles.css` phone-first, and tighten the compact Layers card.
- **Status:** ready for review

## Decisions

- 2026-12-31: Keep the existing breakpoints (361px, 721px, 1101px) and the same look. Only the cascade direction changes, plus the Layers compact fixes.
- 2026-12-31: Compact Layers rows are 44px even when the browser reports a fine pointer, so a phone-width check still hits the touch size. Desktop mouse rows stay 32px.
- 2026-12-31: Cities and Labels stack in one column on compact, because the two-column grid left a wide empty gap.
- 2026-12-31: Short landscape chrome uses `max-height` plus `min-width`, then the 721px query restores desktop. No `max-width` media queries.

## Done

- Phone chrome is the unprefixed CSS. Larger screens restore with `min-width` queries in `em`.
- Compact Layers: 44px rows, stacked checks, card still fully on screen at 320px.
- Map stage still fills the area between the bars at 320px and 358px.

## Verification

- `bun run check` passes.
- No horizontal scroll at 320, 358, 375, 721, 1101, 1280, or 667×375.
- Screenshots at 320px, 358px, 375px, and 1280px, including Layers, search, a country card, and About.
- Desktop shows one Mercator label and “When I point”. Landscape keeps the EN code.

## Open questions / follow-ups

- Search, Layers, and About stay icon-only at 360px and below, matching the current compact bar.
