# fix/search-field-height

- **Goal:** make the search field as tall as the other top bar controls on touch screens (#49).
- **Status:** ready for review. Stacked on `fix/card-width`.

## Decisions

- 2027-01-01: the field uses the size that the bar's buttons already share, so they can't drift apart. With a mouse nothing changes.

## Done

- The search input is 44px high on touch, on phones and tablets. It was 36px.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium, 294 searches (seven languages, 7 window sizes, mouse and touch, with no text, with matches and without): the input has its full height, the field fits the bar, and the results stay in the window.
- The search keyboard, matching and phone checks pass, and so do 168 top bars.

## Open questions / follow-ups

- None.
