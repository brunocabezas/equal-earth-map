# fix/map-resize-center

- **Goal:** the map stays in place when the window changes size, also while the page is still loading.
- **Status:** ready for review

## Decisions

- 2027-01-02: `layout()` stored the new stage size before reading which place was in the middle, so it read the wrong place and the map moved by half of the change. It now reads the place first.
- 2027-01-02: the whole map stays whole, and a country just selected is framed again for the new size. On a phone Brazil needs 8x to fill the screen and on a desktop 2.8x, so keeping the zoom would leave it far too large or too small.
- 2027-01-02: once the map is moved by hand, a resize keeps the place in the middle and the zoom instead.

## Done

- After a resize, the map looks the same as on a fresh load at that size.
- Before, widening the window from 1500 to 1904px moved the world map 223px to the left. The same happened in v1.1.0, v1.2.0, and v2.0.1.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- 16 resizes between desktop, tablet, and phone sizes, compared with a fresh load: world view, Russia, Brazil, and Poland, with Overlay, Pair, Morph, the stripes off, the Pacific view, and Arabic. 14 differed before. Now 15 match within 0.1% of pixels. The other one, Brazil from desktop to phone, shows the same picture with a canvas 8px taller, because the test turned touch on just after resizing.
- Widened at six moments between 60 and 1800 ms into the load: Russia ends within 0.1px of a fresh load.
- Zoomed or dragged by hand, then resized: the same place stays in the middle, at the same zoom.

## Open questions / follow-ups

- None.
