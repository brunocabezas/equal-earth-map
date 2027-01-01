# feat/search-commands

- **Goal:** open search with `/`, show something useful before typing, and run map actions by name.
- **Status:** ready for review. Stacked on `feat/phone-map-controls`.

## Decisions

- 2027-01-01: one field for places and commands, not a second palette. Places come first, then up to three commands. Starting with `/` lists only commands.
- 2027-01-01: a command presses a control that is already on the page. Nothing can be done from search that has no button, and both always do the same thing.
- 2027-01-01: the list on focus offers the three most distorted countries over a million km², the other comparison types, the Mercator switch, Cities, and All commands.
- 2027-01-01: single-key shortcuts need an off switch (WCAG 2.1.4, level A), so "Single-key shortcuts" is a command. It covers `/`, `+`, `-` and `0`, and is kept in `localStorage`.
- 2027-01-01: no new script file, to stay within the request budget.

## Done

- `/` opens search outside text fields. Escape goes back to where focus was.
- Enter runs the first match. A bare `/` waits for a choice.
- Commands match in the page's language and in English, with or without accents.
- Tab goes past the list instead of through every row.
- Ctrl or Cmd with `+`, `-` or `0` zooms the browser only. It also zoomed the map before.
- `DESIGN.md` describes the list, the commands and the `/` key.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium: 91 search checks (keyboard, matching in seven languages, touch at 320px and 375px), 54 zoom, selection and drag checks, 210 layouts.
- Not tried with a screen reader or on a real phone.

## Open questions / follow-ups

- None.
