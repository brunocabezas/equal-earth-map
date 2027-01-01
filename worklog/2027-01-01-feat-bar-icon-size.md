# feat/bar-icon-size

- **Goal:** make the icons in the round top bar buttons larger, without shrinking the buttons.
- **Status:** ready for review. Stacked on `fix/measure-marks`.

## Decisions

- 2027-01-01: the buttons keep their size, 44px on touch and 36px with a mouse, because that is the tap area. Only the icon grows.
- 2027-01-01: an icon without its word goes from 16px to 24px. 20, 22 and 24 were compared; at 24 the icons match the globe mark beside them. An icon next to its word stays 16px.
- 2027-01-01: the line stays about 1.75px thick, so the larger icons don't look heavier.
- 2027-01-01: the bar's buttons share one size value. Search and About had their own phone rule, which overrode the 44px touch size.

## Done

- Search, Layers and About show a 24px icon wherever they have no word.
- On touch phones from 361 to 720px, Search and About are 44px circles. They were 36px wide and 44px tall.
- The language button is 44px on touch. It was 36px.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium, 168 top bars (seven languages, 12 window sizes, mouse and touch): every button has its full size, the round ones are round with the icon centered, and nothing overlaps or is cut off. The same check found problems in 84 of them before.
- The open Search, Layers and Language menus land in the same place, apart from Language on touch tablets, which sits 4px lower under its taller button.
- 392 map layouts with no overlaps or clipped text.

## Open questions / follow-ups

- The search field is still under 44px on touch: #49.
