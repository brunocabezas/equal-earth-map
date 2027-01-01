# perf/phone-speed

- **Goal:** make the atlas quick on a slow phone: loading, zooming in, and the first switch to Pair (#43). Fewer requests on the first view, and a lighter one with Save-Data on.
- **Status:** in progress

## Decisions

- 2027-01-01: D3 and TopoJSON are bundled from `scripts/map-libs.js`, which sets the two globals itself. The old script patched a minified name (`fc`) into the bundle, so adding or removing one D3 function left `d3` undefined while the build still passed.
