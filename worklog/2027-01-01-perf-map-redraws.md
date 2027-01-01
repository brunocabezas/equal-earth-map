# perf/map-redraws

- **Goal:** make map redraws cheap enough that switching comparison types, dragging and hovering don't hold up the page.
- **Status:** ready for review

## Decisions

- 2027-01-01: about 96% of a switch was projecting the 1:50m countries, not painting. Each country was projected three times (path, bounds, centroid), and Pair did that for three maps, one of them thrown away. Now it is one pass, kept per projection (last three), so going back to a view reuses it.
- 2027-01-01: the Mercator switch never changes the projection, so it only repaints the stripes.
- 2027-01-01: while a drag or the Morph slider redraws every frame, the 1:110m-sized preview countries stand in and lakes and rivers hide. Full detail returns on release. Before, water stayed behind in its old position.
- 2027-01-01: repaints go through `requestPaint()`: many changes in one task, one paint in the next frame. A switch used to paint the map three times.
- 2027-01-01: the stripes are stored as a picture. Hovering copies it and redraws only the area around the country.
- 2027-01-01: at world view, outlines skip points less than 0.25 px apart. Zooming in uses every point.
- 2027-01-01: no worker and no WebGL. Both would add weight and a second drawing path for a cost that caching already removes.
- Skills read from skills.sh for this: `canvas-2d-performance`, `canvas2d-data-visualization`, `core-web-vitals`. None installed in the repo.

## Done

- Time from tap to the new map on screen, before and after:

|                           | Phone 375px, 4x slower CPU | Desktop 1440px |
| ------------------------- | -------------------------- | -------------- |
| Overlay to Morph          | 2240 to 125 ms             | 500 to 51 ms   |
| Morph to Pair, first time | 4560 to 530 ms             | 930 to 130 ms  |
| Pair to Overlay           | 2400 to 110 ms             | 445 to 55 ms   |
| Mercator on               | 1780 to 39 ms              | 420 to 23 ms   |
| Morph slider, one frame   | 1060 to 170 ms             | 190 to 71 ms   |
| Reset                     | 2020 to 340 ms             | 440 to 138 ms  |
| Zoom in                   | 610 to 590 ms              | 107 to 106 ms  |
| Hover another country     | none                       | 103 to 20 ms   |

- Longest block while loading on desktop: 386 to 103 ms. Country sizes are measured in slices.

## Verification

- `bun run check` and `bun run build` pass.
- Headless Chromium, software drawing, outside requests blocked. Numbers compare the two builds on one machine; they are not field data.
- 34 states compared with `master` by screenshot (1280 and 375px: hover, select, zoom, layers, centres, drag, Morph, Pair). At full detail at most 0.03% of pixels changed visibly, apart from the legend card below. With thinned outlines, scattered edge pixels differ; not visible at 4x magnification.

## Open questions / follow-ups

- Zooming in still takes about 0.6 s on the slowed phone: every stripe and border is drawn at full detail.
- The first switch to Pair projects the whole Mercator map at once (about 0.3 s on the slowed phone).
- The legend card loads at 226px or 248px wide depending on when its web font arrives. `master` does it too.
