# fix/edge-country-framing

- **Goal:** Russia opens closer in, instead of almost at world size.
- **Status:** ready for review

## Decisions

- 2027-01-02: the edge of the map runs through Russia, so a box around both of its ends was as wide as the world. The view now frames the larger side only. The smaller side stays at the other end of the map.
- 2027-01-02: the rule is for every country that the edge runs through, not for Russia alone. With Africa in the middle those are also the United States, New Zealand, Fiji, and Kiribati. With another center, or a globe turned by hand, they are others, such as China, India, and Greenland.
- 2027-01-02: the stripes of such a country now lie around its larger side. They used to grow from a point between the two ends, which put Fiji's stripes beside the islands once it opened close in.
- 2027-01-02: Russia opens at 1.28x on a wide screen, because its stripes are almost twice as wide as the country and have to fit. With Mercator off it opens much closer.
- 2027-01-02: projecting the two sides again made every redraw 27 to 48% slower. They are measured from the points already projected instead, which takes about 1% of a redraw.

## Done

- At 1500px: Russia from 1.05x to 1.28x, the United States to 2.09x, New Zealand to 6.5x, Fiji to 12.6x, Kiribati to 7.4x.
- Every other country opens exactly as before.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- All 241 countries compared with v2.0.3 for the three map centers: 5, 6, and 5 differ, and the edge of the map runs through each of them.
- Globe turned by hand to six other positions, in Overlay and in Morph, all countries: only Antarctica still opens at world size. Where Russia is whole, near the middle of the map, it opens at 1.10x to 1.16x, because all of it has to fit.
- For Russia, the United States, and New Zealand: a resize gives the same view as a fresh load, zooming out ends centered, and there is no sideways scroll at 320px.
- Not tested on a real phone.

## Open questions / follow-ups

- Kiribati opens on its eastern islands, which are larger. The capital, Tarawa, is at the other end of the map.
