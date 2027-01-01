# fix/compare-switching

- **Goal:** switching between Overlay, Morph and Pair keeps the zoom, the place and the selected country, and dragging in Morph behaves.
- **Status:** ready for review. Stacked on `perf/map-redraws`.

## Decisions

- 2027-01-01: Pair has no view of its own. Both halves show the place and zoom of the full map, so there is nothing to lose when switching. The zoom buttons work there; dragging stays off (asked for).
- 2027-01-01: in Pair, a tap at world view only selects the country. When zoomed in, it also brings the country to the middle.
- 2027-01-01: vertical dragging moves the map only in Morph, once it has left Equal Earth, because then there is more map above and below. It stops at the map's edge and eases back to the middle when the slider returns to Equal Earth. The up and down arrow keys follow the same rule.
- 2027-01-01: a sideways drag turns the globe by as much as keeps the land under the pointer. It was a fixed 0.35° per pixel.
- 2027-01-01: the area the map fits into is measured when the stage changes size or is reset. An open place card no longer rescales the map in the middle of a drag or a switch.

## Done

- Zoom, place and selection survive every switch. The selected country is outlined in both halves of Pair.
- Turning the Mercator map on a phone no longer changes its size. It was fitted after turning, and a turned outline is cut at the date line and measures too narrow.
- A drag no longer selects the country where it ends.
- Africa, Americas and Pacific show the whole globe. They turned the map but kept the old middle, which pushed half of it off screen.

## Verification

- `bun run check` and `bun run build` pass.
- 46 checks in headless Chromium at 1280 and 375px: six switches in a row with Libya selected, Pair zoom and drag, vertical and sideways drags at the start, middle and end of Morph, the map centres.

## Open questions / follow-ups

- At world view on a phone, one finger turns the globe, and pinching to zoom may not start from there. Needs a check on a real device.
