# feat/pair-drag-zoom

- **Goal:** drag and zoom the maps in Pair, like in the other comparison types.
- **Status:** ready for review. Stacked on `fix/search-accents`.

## Decisions

- 2027-01-01: dragging was off in Pair on purpose (see `fix-compare-switching`). Asked for now, together with zooming.
- 2027-01-01: the land under the pointer stays under it in the half being used. The other half follows to the same place and zoom, so the two distances differ: the same drag covers fewer degrees on Mercator near the poles.
- 2027-01-01: d3's zoom handles one map, so Pair has its own pointer and wheel handling. d3 still keeps the zoom, for the buttons and the other types.
- 2027-01-01: at world view only sideways drags do something, because Equal Earth is fully shown. Same rule as Overlay.
- 2027-01-01: zooming out eases to the middle, so reaching world view doesn't jump.
- 2027-01-01: while moving, a picture of each half moves and the map is redrawn on release, as in the other types. The edges stay empty until then.
- 2027-01-01: tried sliding the Mercator half while turning instead of projecting it again. It saved 16% per frame and needed a second way to draw the half, so it was left out.

## Done

- Mouse drag, wheel, trackpad pinch, one-finger drag and two-finger pinch work in both halves. Lifting one finger of a pinch keeps dragging with the other.
- Pinching works from world view in Pair.
- Arrow keys turn the globes at world view, and stop at the map's edge when zoomed in.
- The tooltip hides during a move.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium: 48 checks of dragging, wheel, pinch and arrow keys at 1280 and 375px; 39 of Pair's titles and layers; 54 of zoom and selection; 91 of search; 392 layouts.
- One frame, in software drawing, desktop and phone slowed down 4x: moving or zooming 21 to 24 ms and 30 to 40 ms; turning 72 ms and 350 ms. Turning in Overlay takes the same on that phone.

## Open questions / follow-ups

- After turning the globes in Pair, full detail takes about 1 s to return on a phone slowed down 4x (0.25 s on desktop). Covered by #42.
- Pinching from world view in the other types is still open in #43. The handling here could be reused.
