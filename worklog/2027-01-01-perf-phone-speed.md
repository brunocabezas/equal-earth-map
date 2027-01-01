# perf/phone-speed

- **Goal:** make the atlas quick on a slow phone: loading, zooming in, and the first switch to Pair (#43). Fewer requests on the first view, and a lighter one with Save-Data on.
- **Status:** in progress

## Decisions

- 2027-01-01: D3 and TopoJSON are bundled from `scripts/map-libs.js`, which sets the two globals itself. The old script patched a minified name (`fc`) into the bundle, so adding or removing one D3 function left `d3` undefined while the build still passed.
- 2027-01-01: country sizes come from the build (`dist/sizes.js`), which already measured them for the country pages and downloads. Measuring them again in the browser was the largest part of the load.
- 2027-01-01: outlines keep their projected points, and a canvas path is made per level of detail when first drawn. Points are left out only where the line stays within about 1/8 px of the real one (1/4 px for the stripes, which end in a thicker line).
- 2027-01-01: after a zoom the picture on screen shows enlarged first, and the sharp map in the next frame. Not in Pair, where the two halves move on their own.
- 2027-01-01: Pair's Mercator map is projected when the comparison menu opens, not for everyone after loading: most visits never open Pair.
- 2027-01-01: corners of thick outlines are cut at 2x the line width. Canvas allows 10x, which drew spikes into the sea, and they moved when points were left out.
- 2027-01-01: the page's own scripts are joined and minified with `bun build`, already used for D3. No new dependency. The language pack stays apart because each page loads its own.
- 2027-01-01: Save-Data holds back the 1:50 million coasts until the first zoom. They still load for everyone else, at low priority.
