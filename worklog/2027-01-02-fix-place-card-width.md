# fix/place-card-width

- **Goal:** the place card takes less of the map, and its width follows the place name, the three buttons, and the close button.
- **Status:** ready for review

## Decisions

- 2027-01-02: the card is as wide as its first row (name, buttons, close), and the text below wraps to that width. At least 16rem, or the figures would not fit beside their labels. At most 30% of the window, between 19 and 22rem. It was 400px.
- 2027-01-02: the buttons are icons at every width, without a border, on a slightly darker background. With their words they needed about 320px in English and more in other languages. The words show as tooltips and stay there for screen readers.
- 2027-01-02: the shared guideline now allows an icon without its word in a crowded overlay (dev-guidelines #26), so `AGENTS.md` lists only the narrower tap areas as an exception.
- 2027-01-02: where a name leaves no room, the buttons go under it.
- 2027-01-02: the icons stand 4px apart on phones too. At 16px, which gave each a 44px wide tap area, they looked loose. They now take a tap 32 to 38px wide and 44px high, an exception in `AGENTS.md`.
- 2027-01-02: the icons keep a transparent border, because high-contrast mode drops backgrounds.
- 2027-01-02: the message after a copy has a line of its own, so it can't change the card's width.
- 2027-01-02: the width now depends on the title font, so a system font scaled to the widths of Source Serif 4 stands in until it arrives. Without it the card grew by up to 17px and its text wrapped again.
- 2027-01-02: this branch sits on `fix/edge-country-framing` (#65), because both change the same paragraph of `DESIGN.md` and one preview then shows both.

## Done

- At 1280px, Iran's card is 256px wide (20% of the map), Saudi Arabia's 286px (22%), and the widest 352px (28%). All were 400px (31%).
- The buttons sit beside the name for 229 of the 241 countries at 1280px, 221 on a 375px phone, and 150 at 320px.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- All 241 countries: at 320, 360, 375, 768, 1024, 1280, and 1500px, in Pair at 375, 800, and 1280px, and in the seven languages at 1280px. Nothing overflows, and no tap area touches the close button.
- With the web fonts 2.5 seconds late, the card changes by 1px at most.
- Iran, Saudi Arabia, the United Kingdom, the United States, a city, Pair, and Arabic checked by eye. Copy link and Copy JSON work with a click.
- Not tested on a real phone. The stand-in for Android was measured on Linux with the same font.

## Open questions / follow-ups

- On a tablet held upright (768px) the card takes 33 to 40% of the map.
