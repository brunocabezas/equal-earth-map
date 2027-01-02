# feat/header-button-background

- **Goal:** the header buttons have a background slightly darker than the bar instead of a border, like the icons on the place card.
- **Status:** ready for review

## Decisions

- 2027-01-02: Search, Layers, Download, and About lose their border. Language had neither a border nor a background and gets the same fill, so the row matches.
- 2027-01-02: hover goes darker, as on the place card. An open menu still turns its button cream.
- 2027-01-02: the buttons keep a transparent border. High-contrast mode drops backgrounds and draws that border, so the buttons still have an outline there. It also keeps their size as it was.
- 2027-01-02: this branch sits on `fix/place-card-width` (#66), because both change `styles.css` and `DESIGN.md` in the same places.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- Checked by eye at 320, 375, 900, and 1280px, in English, Russian, and Arabic, with hover, an open menu, and high-contrast mode. No sideways scroll, and the bar keeps its height.

## Open questions / follow-ups

- None.
