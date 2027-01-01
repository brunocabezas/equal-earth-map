# feat/compare-proposals

- **Goal:** Add Morph and Pair as comparison types beside Overlay, keep horizontal turn as canvas handling, and put the active comparison control on the map.
- **Status:** ready for review

## Decisions

- 2026-12-31: Overlay stays the default. The Mercator switch turns the hatch on or off. Morph is a gradual Equal Earth to Mercator slider. Pair shows both maps and needs no extra control.
- 2026-12-31: Comparison types live behind one icon above the zoom stack. Overlay remains reachable without opening that menu.
- 2027-01-01: Horizontal drag at world view turns longitude. Reset restores zoom, pan, and rotation.
- 2027-01-01: Morph keeps the current map center while sliding, including after a turn.
- 2027-01-01: The Mercator switch and the Morph slider share the top-left map slot. The compare-off restore chip is gone because the switch stays visible.

## Done

- Overlay, Morph, and Pair can be chosen from the map comparison menu. Shared links use `compare=morph` and `compare=pair`.
- Morph blends the two projections and keeps the current center. Pair draws Mercator and Equal Earth together.
- The globe can be turned sideways at world view. Reset returns to the chosen center.
- The Mercator switch moved from the top bar onto the map, next to where the Morph slider appears.

## Verification

- `bun run check` and `bun run build` pass.
- Overlay, Morph, Pair, turn, Reset, and the map-side Mercator switch checked at 320, 375, and 1280, plus Arabic at 1280.
- Morph checked after a turn and after zoom, at the start, middle, and Mercator end.

## Open questions / follow-ups

- Morph and turn rebuilds are still slower than overlay pan.
- `DESIGN.md` still describes the Mercator switch in the night bar.
