# fix/phone-country-framing

- **Goal:** on a phone a country opens larger, and no longer behind the place card.
- **Status:** ready for review

## Decisions

- 2027-01-02: on a phone the country goes in the middle of the space that the place card and the bottom controls leave free, and fills up to 90% of it. Before, it went in the middle of the whole screen, and the card covered the top of Saudi Arabia and Brazil.
- 2027-01-02: the stripes may be up to 1.3 times as wide as the screen, so their ends can run off the sides. Fitting them whole kept Russia at 1.8x. With no limit, Greenland's stripes filled the screen and lost their shape.
- 2027-01-02: this holds where the card is at least half as wide as the screen. Tablets and wide screens keep their view, and so does Pair.
- 2027-01-02: a country's own middle goes in the middle, unless an end would leave the space. With the middle of its box, Easter Island pushed Chile under the zoom buttons.
- 2027-01-02: this put the JavaScript 0.2 KB over its 60 KB limit. Instead of raising the limit, the two copies of the code that measures a shape became one, and a fallback that could never run went away. 94 bytes are left.
- 2027-01-02: this branch sits on `feat/header-button-background` (#67), so that one preview shows everything.

## Done

- At 375x667: Russia opens at 2.3x instead of 1.4x, Canada at 3.8x instead of 2.3x, the United States at 3.7x instead of 2.4x.
- Brazil opens a little smaller, at 6.2x instead of 8x, and all of it shows.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- Thirteen countries checked by eye at 320x568, 375x667, and 430x932.
- All 241 countries at 1280px, with and without the stripes, and at 768px: they open exactly as before.
- Before and after the clean-up of the measuring code: the same pictures, to the pixel, for eight pages at 1280 and 375px, and the same opening view for all countries with the three map centers.
- Turning the phone and back gives the same zoom. Zooming out ends with the whole map in place, in Overlay, Pair, and Morph.
- Not tested on a real phone.

## Open questions / follow-ups

- On a phone held sideways a country still opens in the middle of the screen, partly behind the card.
