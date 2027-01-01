# fix/search-accents

- **Goal:** find a place whether or not its accents are typed.
- **Status:** ready for review. Stacked on `feat/pair-names-layers`.

## Decisions

- 2027-01-01: accents are removed from both the typed text and the names, with the function commands already used. Some names in the data have no accent ("Bogota"), so typing "bogotá" has to work too.
- 2027-01-01: "ø" is replaced by hand. It is a letter of its own, not an "o" with an accent, and two cities have it (Tromsø, København).
- 2027-01-01: nothing is stored. Comparing all 1,373 names takes under a millisecond on a desktop.

## Done

- "sao paulo" finds São Paulo, "cote" finds Côte d'Ivoire, "bogotá" finds Bogota.
- The "no match" message repeats the text as it was typed.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium: all 75 cities with accented names are found typed plainly and in full, and the 91 search checks still pass.

## Open questions / follow-ups

- None.
