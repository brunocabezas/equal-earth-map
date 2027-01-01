# perf/phone-speed

- **Goal:** make the atlas quick on a slow phone: loading, zooming in, and the first switch to Pair (#43). Fewer requests on the first view, and a lighter one with Save-Data on.
- **Status:** ready for review

## Decisions

- 2027-01-01: D3 and TopoJSON are bundled from `scripts/map-libs.js`, which sets the two globals itself. The old script patched a minified name (`fc`) into the bundle, so adding or removing one D3 function left `d3` undefined while the build still passed.
- 2027-01-01: country sizes come from the build (`dist/sizes.js`), which already measured them for the country pages and downloads. Measuring them again in the browser was the largest part of the load.
- 2027-01-01: outlines keep their projected points, and a canvas path is made per level of detail when first drawn. Points are left out only where the line stays within about 1/8 px of the real one (1/4 px for the stripes, which end in a thicker line).
- 2027-01-01: after a zoom the picture on screen shows enlarged first, and the sharp map in the next frame. Not in Pair, where the two halves move on their own.
- 2027-01-01: Pair's Mercator map is projected when the comparison menu opens, not for everyone after loading: most visits never open Pair.
- 2027-01-01: corners of thick outlines are cut at 2x the line width. Canvas allows 10x, which drew spikes into the sea, and they moved when points were left out.
- 2027-01-01: the page's own scripts are joined and minified with `bun build`, already used for D3. No new dependency. The language pack stays apart because each page loads its own.
- 2027-01-01: Save-Data holds back the 1:50 million coasts until the first zoom. They still load for everyone else, at low priority.

## Done

Medians of three alternating runs, 375px screen, 4x slower CPU, software drawing:

|                                | master  | this branch |
| ------------------------------ | ------- | ----------- |
| Load, total blocking time      | 1463 ms | 533 ms      |
| Load, longest block            | 479 ms  | 246 ms      |
| Zoom in, first response        | 824 ms  | 10 ms       |
| Zoom in, sharp map             | 823 ms  | 402 ms      |
| First switch to Pair           | 814 ms  | 217 ms      |
| Requests, first view           | 20      | 14          |
| JavaScript, gzipped            | 69.6 KB | 59.2 KB     |
| Lighthouse mobile, Performance | 74–75   | 87–93       |

- The `check:size` limit for JavaScript is back to the guideline's 60 KB, and its exception is out of `AGENTS.md`.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 axe checks).
- Lighthouse mobile: Accessibility, Best Practices, and SEO 100. FCP 1.7 to 1.8 s, LCP 2.0 to 2.4 s, TBT 266 to 406 ms.
- Place cards for all 241 countries, and the CSV and JSON downloads, are the same as on `master`.
- Same mouse, wheel, touch, and keyboard steps on both builds: same cards, tooltips, addresses, and announcements. Without the stripes, at most 0.005% of pixels change visibly. With them, up to 1.4%, along the stripe outlines.
- Save-Data: no detailed coasts at world view, one download after zooming. A blocked download is tried again at the next zoom.
- The deploy's own steps with a stamped `version.js`: About shows the tag and commit.
- Not tested on a real phone.

## Open questions / follow-ups

- Pinching on a real phone stays on #42.
