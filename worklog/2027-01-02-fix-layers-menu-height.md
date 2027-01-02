# fix/layers-menu-height

- **Goal:** the Layers menu covers less of a phone screen.
- **Status:** ready for review

## Decisions

- 2027-01-02: the checks stand in two columns on a phone. The last one, with the longest name, has a row of its own.
- 2027-01-02: every tap area stays 44px high. The space came from the rows, the padding above the title, and the map centers, which are drawn 36px high.
- 2027-01-02: the map centers have a pale background instead of a border, like the other buttons.
- 2027-01-02: wide screens keep the single column, because the menu is already low there.
- 2027-01-02: this branch sits on `fix/phone-country-framing` (#68), so that one preview shows everything.

## Done

- From 385 to 271px high on a phone.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- Seven languages at 320px: no name wraps, and nothing overflows. The menu at 1280px is unchanged.
- Not tested on a real phone.

## Open questions / follow-ups

- None.
