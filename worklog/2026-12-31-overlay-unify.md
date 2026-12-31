# fix/overlay-unify

- **Goal:** Unify overlay cards, stop the Layers popover clipping, replace the Mercator menu with an on/off switch, and explain each country’s Mercator change in words.
- **Status:** ready for review

## Decisions

- 2026-12-31: Mercator comparison is a labeled switch. Default stays on, with stripes on every country and hover/tap still emphasizing the country under the pointer. `?compare=off` still hides the stripes. Older `compare=hover` links open with comparison on.
- 2026-12-31: Layers lists Cities, Labels, Lakes, Rivers, and the lat/long grid in one column. Countries stay painted and are not listed. The desktop card anchors to the Layers pill and stays inside the viewport, including Arabic.
- 2026-12-31: From 361px to 720px the name sits on the first bar row and the controls share the second. Search and About are icon-only there so the Mercator switch and Language stay on that row.
- 2026-12-31: The Mercator control is a track-and-thumb switch. Off is a well-teal capsule with the cream thumb at the start; on is a cream track with the ink thumb at the end. The accessible name stays “Mercator comparison”; `aria-checked` carries the state.
- 2026-12-31: Selecting a country opens with a sentence: Equal Earth shows that country at its true size, and how Mercator draws it larger or smaller. The measure rows follow.

## Done

- Layers no longer runs off the right edge. The locked Countries row is gone, and the card padding is even around the title, close button, and last row.
- Overlay cards share the same ice panel, 12px corners, and check/menu row treatment.
- Mercator is a switch beside the word Mercator, not a filled or outlined pill.
- A selected country card states the Equal Earth / Mercator size change in a readable sentence.

## Verification

- `bun run check` passes.
- Layers checked at 320, 375, 667×375, and 1280, plus Arabic at 320 and 1280. Cities still toggles.
- Country cards checked for Zambia, Greenland, compare off, search-to-select, Arabic, and 320.

## Open questions / follow-ups

- Short landscape Layers still scrolls to reach Lat/long grid and Center map.
