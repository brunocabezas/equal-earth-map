# fix/place-card-width

- **Goal:** on wide screens the place card takes less than 30% of the map, closer to 20%.
- **Status:** ready for review

## Decisions

- 2027-01-02: the card is 18rem (288px) wide from 721px up, where it was 400px. A fixed width keeps the card the same from country to country and while the fonts load.
- 2027-01-02: the three labelled buttons needed about 320px in English and more in other languages, so they are round icons at every width now, as on phones. Their names show as tooltips and stay there for screen readers.
- 2027-01-02: this branch sits on `fix/edge-country-framing` (#65), because both change the same paragraph of `DESIGN.md` and one preview then shows both.

## Done

- Share of the map at 1920, 1500, 1280, and 1024px: 15, 19, 23, and 28%, where it was 21, 27, 31, and 39%.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- All 241 countries in the seven languages at 1280px: nothing overflows or scrolls, and the tallest card is 368px.
- Pair, a city card, and Arabic checked by eye at 1280px. Copy link and Copy JSON work with a click.

## Open questions / follow-ups

- Between 721 and 960px, such as a tablet held upright, the card still takes 30 to 40% of the map. Narrower than this, the figures would no longer fit beside their labels.
