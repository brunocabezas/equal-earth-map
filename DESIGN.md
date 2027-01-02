---
name: Equal Earth Map
description: Teal-case chrome and ice legend cards over a light-blue ocean.
colors:
  accent: "#c26148"
  accent-bright: "#e29578"
  accent-text: "#a84c38"
  ink: "#054a52"
  ink-soft: "#4d7378"
  night: "#006d77"
  night-deep: "#032f34"
  cream: "#edf6f9"
  cream-soft: "#d4e8ea"
  paper: "#edf6f9"
  panel: "#f4fafb"
  field: "#ffffff"
  field-hover: "#ffddd2"
  ocean: "#b9d2df"
  ocean-deep: "#6a9bb0"
  stage: "#b9d2df"
  lake: "#8fb8cc"
  line: "rgba(5, 74, 82, 0.14)"
  merc-hatch: "rgba(194, 97, 72, 0.62)"
  merc-hatch-mute: "rgba(194, 97, 72, 0.34)"
  city-halo: "#edf6f9"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  display-compact:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-compact:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
    lineHeight: 1.45
    letterSpacing: "normal"
  label:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 550
    lineHeight: 1.3
    letterSpacing: "normal"
  meta:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 450
    lineHeight: 1.35
    letterSpacing: "0.01em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.92em"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "normal"
rounded:
  xs: "2px"
  md: "8px"
  lg: "12px"
  dialog: "16px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.night-deep}"
    textColor: "{colors.cream}"
  button-seg:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 8px"
    height: "36px"
  button-seg-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    height: "36px"
  mode-btn-active:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  input-search:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 10px 0 12px"
    height: "36px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 14px"
  zoom-btn:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    size: "42px"
    width: "42px"
    height: "42px"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    size: "36px"
    width: "36px"
    height: "36px"
---

# Design System: Equal Earth Map

## Overview

**Creative North Star: "The Night Chart Table"**

The atlas sits in a dark teal instrument case. Night bars frame the globe; ice legend cards float on the map like paper laid on a chart table. The map is the artifact. Chrome recedes.

Density is Operate-mode: compact, scannable, one task at a time. Personality lives in the serif name, the coral mark, and the peach-and-sage countries — not in decoration on every control.

**Key Characteristics:**

- Skobeloff chrome, ice legends, light-blue ocean
- Source Serif 4 for the product name and place titles only
- Source Sans 3 for all UI
- Coral used as a rare mark (focus, capitals, checks, caret)
- Offset shadow under floating chrome, never a halo
- Pills for choices, 8–12px rounds for fields and cards

## Colors

Night and ice do the structure. Coral is the only warm UI accent. Ocean and peach belong to the globe, not to buttons. Chrome and ice come from [Coolors 006d77 · 83c5be · edf6f9 · ffddd2 · e29578](https://coolors.co/006d77-83c5be-edf6f9-ffddd2-e29578). The globe water stays the previous light blue (`#b9d2df`), not the Coolors tiffany. Coral is darkened to `#c26148` so focus rings meet 3:1 on ice.

### Primary

- **Chart coral** (`colors.accent`): Focus rings, search caret, checkbox accent, text selection wash. Bright coral (`colors.accent-bright`) for capital dots on the globe. Text coral (`colors.accent-text`) for links on ice so they meet 4.5:1. Mercator hatch on the globe and legend uses washed coral (`merc-hatch` / `merc-hatch-mute`). City dots get an ice halo (`city-halo`). Not a fill for large surfaces.

### Secondary

- **Globe ocean** (`colors.ocean`): Equal Earth water fill, the previous light blue. Stage (`colors.stage`) matches it so the empty canvas is the same water. Lakes (`colors.lake`) are a slightly deeper blue on that ocean.

### Neutral

- **Skobeloff** (`colors.night`) and **well teal** (`colors.night-deep`): Top bar and dark fills.
- **Ice** (`colors.cream`) and **ice-soft** (`colors.cream-soft`): Type and active pills on night. Text selection mixes coral.
- **Ink** (`colors.ink`) and **teal mute** (`colors.ink-soft`): Type on paper. Mute is teal, not gray.
- **Legend panel** (`colors.panel`), **paper** (`colors.paper`), **field** (`colors.field`): Cards and inputs. Field hover uses unbleached silk (`colors.field-hover`).
- **Hairline** (`colors.line`): Borders on paper.

**The One Warm Mark Rule.** Coral appears as a mark, never as a page background or a row of filled buttons.

**The No-Cool-Gray Rule.** Secondary text on night is ice-tinted. Secondary text on paper is ink-tinted teal. Do not use neutral gray.

**The Ice-on-Night Rule.** Ice cards set ink type themselves. Never inherit cream from night chrome.

## Typography

**Display Font:** Source Serif 4 (Iowan Old Style, Georgia)
**Body Font:** Source Sans 3 (Segoe UI, sans-serif)

Latin UI stays Source Sans 3. Arabic, simplified Chinese, and Cyrillic fall back to the platform’s script-capable faces so those locales remain readable; they are not a second Latin UI sans.

Until Source Sans 3 arrives, Latin text uses a system font scaled to its widths (`Source Sans 3 Fallback` in `styles.css`), so nothing moves when the fonts swap. Boxes take their width in `rem`, never in `ch`, which changes with the font.

**Character:** The serif is the atlas title plate. The sans is the instrument lettering — humanist, slightly condensed, never Inter.

### Hierarchy

- **Display** (600, 1.25rem, 1.15): Product name in the night bar.
- **Headline** (600, 1.5rem, 1.2): About and 404 titles.
- **Title** (600, 1.375rem, 1.2): Selected place name on a legend card. 1.05rem on narrow viewports.
- **Display compact** (600, 1.125rem): Product name in the night bar on ≤720px.
- **Body** (450, 1rem, 1.45): About prose, max ~62ch.
- **Label** (550, 0.875rem): Buttons, legends, checks.
- **Meta** (450–650, 0.75rem): Fieldset legends, search result kinds.

**The Serif-for-Places Rule.** Source Serif 4 is for the product name and geographic titles. Controls, legends, and data stay sans.

## Layout

Full-viewport app shell: night top bar (min-height 64px, 48px on small screens) with a thin-line globe mark beside the serif name. Search, Layers, About, and Language sit in the right cluster (Layers, About, and Search icon-only on a phone and in short landscape; Language keeps its native name, then a two-letter code). Download sits in that cluster on a wide screen; on a phone the country files are in About. The map fills the rest of the viewport down to the bottom edge, with no footer; credits live in About. The Equal Earth oval paints as soon as the stage is sized; a light country layer fills in first, then the 1:50 million coasts. Cities, labels, water, and the lat/long grid stay off until chosen in Layers so the first paint is land and Mercator hatch. Mercator stretch overlays are not clipped to the Equal Earth oval, so they can spill into the ocean around the globe, but they stay under the night bars, menus, and place cards. Place cards sit top-left on desktop (`16px`). A card is as wide as its first row, which holds the name, the buttons, and the close cross, and its text wraps to that width: at least 16rem, and on desktop at most 30% of the window, between 19 and 22rem. On compact they also pin top-left (`8px`) so the zoomed country stays in view. The comparison control (the Mercator switch in Overlay, the slider in Morph) sits top-left on desktop, above the place card, and the overlay legend bottom-left. On compact the two share one ice card at the bottom, beside the zoom stack: the legend line on top, the control under it so it stays put under the thumb when the line goes away. The top of the map is then free for the place card. On desktop, selecting a country or city folds the legend into the place card so rest is hatch and map — not a second ice card; on compact it stays in the bottom card. A country card opens with a sentence: Equal Earth shows that country at its true size, and how Mercator draws it larger or smaller. The measure rows follow. Inside a country card the swatch rows drop (measure rows already carry those marks) and the lead sentence stays, using the full card width; a city card keeps the full decoder. Search or tap focuses Close, not a wrapping title ring. On compact the bottom card uses the short line and no swatch rows, and stays left of the zoom stack. Selecting a country puts it in the middle, with room for its Mercator stripes. On a phone it goes in the middle of the space between the place card and the bottom controls and fills up to 90% of it; wide stripes can run off the sides there. Where the edge of the map runs through a country, as it does through Russia, its larger side opens and its stripes lie around that side. Zooming out brings the map back to the middle, and the whole world always sits centred: at that zoom a drag turns the globe instead of moving the map. Pair needs no control. Each of its maps carries its name as a title (Source Serif 4, 600, 1.125rem, with a paper halo): beside the divider when the maps sit side by side, at the outer end when they stack. A paper hairline always separates them. Dragging, the wheel, pinching and the arrow keys work in either half, and the other half follows to the same place: at world view a sideways drag turns both globes; zoomed in, a drag moves both maps. During a move each half shows a picture of its last view, and full detail returns on release. Every layer shows in both halves, with the same cities and rivers as the full map at that zoom; city names stay off the titles. Up to 1100px its place card keeps only the name and the difference, so the titles and the country show in both halves. Layers and Search leave the decoder visible (legend at rest, place card when a place is open), dimmed under the overlay. Hide comparison leaves the rest legend as an ice card with mute “True size only.” and a Show Mercator stripes chip. An open place card does not repeat that restore block; the Mercator switch turns the stripes back on. On compact the place card stays left of the zoom stack. Each measure row starts with a 16px mark level with the capitals of its label: the country's fill, the Mercator stripes, and for the difference a square with its width and height marked, whose lower edge matches the swatches'. The close cross is level with the capitals of the title's first line, on the place card and in About; its button is 36px, 44px on touch. The card's sides are equal, 16px, or 17px on touch: only the title makes room for the button, and the cross ends where the text and numbers end. Copy link, Copy JSON and Download JSON sit beside a country's name, or under a name that leaves them no room: circles without a border, in a pale ink wash, with their name as a tooltip. They are 26px, or 28px on touch, and 4px apart. On touch they take a tap 44px high and 32 to 38px wide. The result of a copy shows on a line under them; until then it takes no space. A city card has no such buttons. Title, sentence and rows use whole-pixel line heights so that the marks stay sharp. Measure rows use the same labels in every language: the figure sits on the right, and long strings wrap on word boundaries. The layout floor is 320px; chrome, legend, and menus must stay inside that width. Equal Earth’s swatch is a stripe of country fills; Mercator’s swatch is the coral hatch overlay. Zoom stack top-right on desktop, bottom-right on viewports ≤720px. Map centering (Africa / Americas / Pacific) is an ice pill cluster floating bottom-right on wider viewports; on ≤720px those chips leave the map and live in Layers so the globe keeps the vertical space. Layers open as a compact ice popover under the Layers pill (X to close). On compact, that popover and the Language menu center under the night bar so they stay inside the viewport. The Mercator pill toggles comparison stripes on or off. Wall maps download from About, not the toolbar. Ice cards always set ink type so they stay readable when nested in night chrome. The place card scrolls inside the remaining map height so size numbers stay above the bottom edge. Spacing scale is 4 / 8 / 12 / 16 / 24. Breakpoints: ≤1100px hides the tagline and shortens the Mercator control label and the language control to a two-letter code; ≤720px turns search into a Search icon that opens an ice field under the bar (the name, Search, Layers, About, and Language stay one row), puts Africa / Americas / Pacific in Layers, and centers the Search, Layers, and Language menus under the bar. Under 360px the top-bar name hides and Mercator shortens to the word Mercator (Off when comparison is hidden); the globe mark stands alone as the home link; Language keeps its two-letter code. Short landscape does the same. Tall viewports scale Equal Earth up so the oval fills more of the stage.

## Elevation & Depth

Floating chrome uses one offset shadow. Surfaces themselves are opaque paper, not glass.

### Shadow Vocabulary

- **Legend lift** (`0 8px 22px rgba(3, 47, 52, 0.18)`): Panels, zoom stack, status.

**The Offset-Not-Halo Rule.** Shadows have y-offset and blur. Do not use a zero-offset colored glow.

## Shapes

Pills (`999px`) for projection, center, and segmented choices. Fields `8px`. Legend cards, layers popover, and zoom cluster `12px`. About dialog `16px`. Hairline borders in `colors.line`. Icons are 16px stroke-1.6 SVG, 24px in a top bar button without its word, not emoji or unmatched Unicode. Dismiss controls are an X icon with an accessible name, never the word Close on ice cards. The brand mark is a thin-line globe (circle, equator, one meridian), 36×36 in the night bar (28×28 on compact), cream stroke, no fill.

## Components

### Buttons

- **Shape:** Full pill, min-height 36px, label type.
- **Primary (dialog action):** Ink fill, ice type, hover well teal. Used for About wall-map downloads.
- **Icon (Search, Layers, Download, About, Language):** Pill without a border on night, filled with well teal at 32%, or 56% on hover, with a visible label and a 16px icon; icon-only at 360px and below / short landscape, a 36×36 circle (44×44 on coarse pointers) with a 24px icon. While its menu is open, a button inverts to cream fill and ink. Buttons filled this way keep a transparent border, which high-contrast mode draws.
- **Mode pill:** Mercator is a labeled switch on an ice card over the map. Off, the track is a pale ink wash; on (default) the track is night teal. The thumb slides from start to end. The label stays Mercator. The globe stays Equal Earth; the switch only shows or hides the comparison stripes.
- **Segmented:** Field fill; active is ink fill and cream type; hover field-hover.
- **Dismiss X:** 36×36 transparent circle on ice, teal-mute stroke, ink on hover. 44×44 on coarse pointers. Accessible name only; no visible Close label.
- **Hover / Focus:** 160ms ease color/background. Focus-visible is a 2px coral ring, 2px offset; on the dismiss X it is a 28px circle around the cross, clear of the text.

### Cards / Containers

- **Corner Style:** 12px legend cards; 16px dialog.
- **Background:** Panel cream, opaque.
- **Shadow Strategy:** Legend lift.
- **Border:** 1px hairline.
- **Internal Padding:** 12px 14px (search well 6px).

### Inputs / Fields

- **Style:** Field cream well, 8px radius, 16px text, no inner border. The search input is 36px high, 44px on touch, like the buttons in its bar.
- **Focus:** 2px coral ring on the well (`box-shadow: 0 0 0 2px`).
- **Placeholder:** Teal mute at full opacity.

### Navigation

Night bar, cream brand serif, thin-line globe mark, the ice search well, then labeled Layers, Download, and About pills and a Language menu. On ≤1100px the tagline hides and Language shortens to EN / ES / FR / PT / AR / ZH / RU. On ≤720px search becomes a Search icon; the field opens as an ice overlay under the bar, and Search, Layers, and Language menus center under the bar. The phone bar stays one row: Search, Layers, and About are icon-only, and country downloads sit in About. From 361px the serif name sits beside the mark: Equal Earth, and from 900px the whole name, Equal Earth Atlas. Between the two the longer name would wrap the words in the pills. At 360px and below the serif name hides and Mercator stays the word Mercator; Language keeps its two-letter code. The globe mark then stands alone as the home link. Skip to map focuses the globe; an ink plus and an inset coral ring mark keyboard focus. Escape leaves the map and hides them. Wall-map downloads live in About as ice pills.

### About overlay

Full-viewport layer (`100svh`), ice card centered. Title and dismiss X stay pinned; only the prose column scrolls. Opening focuses Close so the heading is not a wrapping coral field — from the About pill and from `?about=open`. The decoder stays the first content. The first paragraph tells how to read filled land vs coral Mercator stripes; a hairline under that decoder separates it from the unofficial-map line, the country CSV and JSON downloads, the figure date and Natural Earth link, then the briefing and UN vote later in the card. Map chrome hides while it is open.

### Layers popover

Ice card hugging content, with Cities, Labels, Lakes, Rivers, and the lat/long grid as checks (extra layers off until chosen): one column on desktop, and two on compact, where the grid has a row of its own and the menu stays under half the screen. Countries stay painted and are not listed. Shared URLs use `on=` for extra layers. X to close; opening focuses that X with the coral ring. Anchored to the Layers pill and kept inside the viewport on desktop; centered under the night bar on compact so the card stays in view. On compact, Africa / Americas / Pacific sit in this card, 36px high on a pale ink wash with a 44px tap area, so recenter stays reachable without stealing map height. While it is open, the rest of the atlas is inert so keyboard and assistive tech stay in the card.

### Mercator toggle

A Mercator switch on the map turns the comparison stripes on or off. The thumb slides to the end when comparison is on. Default is on, with every inflated country’s hatch at full strength so the ghosts read as area on the ocean. Pointing at or selecting a country keeps that hatch and greys the others. Off hides the stripes and, at rest, leaves an ice legend card with mute “True size only.” and a Show Mercator stripes chip. An open place card keeps its size sentence and measures, without that restore block. `?compare=off` keeps that state on shared links. On compact and hover-less pointers, tap a country to zoom, open the place card, and keep Mercator’s hatch while comparison is on.

### Language menu

Ice card under the Language pill, same ice-card grammar as Layers. Opening focuses the current language with the coral ring. Items are native names (English, Español, Français, Português, العربية, 中文, Русский), never flags. The pill shows the current native name on wide viewports and the two-letter code when the bar tightens. Each language has its own path, such as `/es/`. Arabic mirrors chrome with logical CSS; the globe itself does not flip.

### Search list and commands

The list opens as soon as the field has focus: three of the countries Mercator stretches most, then the other comparison types, the Mercator switch, Cities, and All commands. Typing finds countries and cities first, then up to three matching commands, with or without accents. Starting with `/` lists only commands. A command presses a control that is already on the page (comparison types, layers, centering, reset, About, languages), so search never holds an action that has no button. Each row is a name over a meta line with its group, plus On when it is active. Arrow keys move through the list, Enter runs the first match, and Tab goes past it.

`/` opens search from anywhere outside a text field, and Escape goes back to where the reader was. With a mouse and a wide screen, a small `/` key in a hairline box sits at the end of the empty field. The Single-key shortcuts command turns off `/`, `+`, `-`, and `0` for people who use speech input (WCAG 2.1.4), and hides that key.

### Compact search

On desktop the night bar has only the ice search field, not a separate Search button. On ≤720px that field hides and a Search icon sits before Layers; it opens the same ice field as a layer above the map. At 360px and below Layers and About also go icon-only; Mercator keeps the word Mercator beside the switch. Escape and tapping the dimmed map close it.

### Zoom stack

42×42 (40×40 on small screens) paper buttons in a 12px cluster with hairline dividers.

### Center cluster

Horizontal ice pill of Africa / Americas / Pacific, inset padding, legend-lift shadow, ink fill on the active cell. Floats bottom-right on the map on viewports wider than 720px. On compact those chips leave the map and live in Layers — navigation, not a chrome row. 44px tall on coarse pointers.

### Credits

No strip under the map at any width. The projection, wall-map, and Natural Earth credits sit at the end of About, behind the info icon in the night bar. Bottom chrome keeps its own safe-area inset.

### Checks

18px rounded checkbox, coral fill and ice check when on, 36px row on desktop and 44px on compact or coarse pointers.

## Do's and Don'ts

### Do:

- **Do** keep Equal Earth as the visual home of the globe; Mercator is a comparison state, not a restyle of the chrome.
- **Do** put place names in Source Serif 4 and everything else in Source Sans 3.
- **Do** tint muted text from ice or ink, never from gray.
- **Do** use coral for focus, caret, capitals, and checks only.
- **Do** set ink on every ice card, including popovers nested in the night bar.

### Don't:

- **Don't** introduce Inter, system-display faces, or a second sans.
- **Don't** nest cards in cards or wrap the map in a card.
- **Don't** add uppercase micro-kickers above headings.
- **Don't** fill large chrome with coral or ocean.
- **Don't** treat country peaches (`#ffddd2` and kin) as UI theme colors; they are globe fills only.
