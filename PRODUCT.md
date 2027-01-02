# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Curious general public. They arrive because a Mercator map (often Google Maps) made Africa look small and Greenland look huge, and they want to see the true size relationship for themselves.

## Product Purpose

Equal Earth Atlas is a free interactive atlas that shows countries at their true relative sizes. Success is two-part: a first-visit aha that Mercator distorts area, then a working atlas they can search, pan, zoom, and compare.

## Positioning

The default view is the Equal Earth projection, an equal-area map with more familiar continent shapes than Gall–Peters. Mercator is available only as a comparison, not as the home view.

## Operating Context

Used in a browser on phone or desktop, often after looking at a conventional web map. One surface: an interactive Natural Earth atlas. Original wall maps (Patterson political, BMZ physical) are downloads.

## Capabilities and Constraints

- Interactive atlas: pan, zoom, search countries and cities, toggle layers, overlay Mercator stretch (every country, when pointing, or hidden) on the Equal Earth globe, recentre on Africa, the Americas, or the Pacific.
- Language switcher: English, Spanish, French, Portuguese, Arabic, Chinese, and Russian. UI chrome, About, and metadata switch; country and city names stay in English until translated place data exists. Each language has its own path (`/`, `/es/`, …). First visit can follow the browser language. No cookies.
- Each country has its own page, with true area and the Mercator comparison in the HTML.
- Country areas download as CSV and JSON. Wall maps: Patterson political and BMZ physical sheets as downloads.
- Public name is Equal Earth Atlas, like the address equalearthatlas.com. Where there is no room, as in the header on a phone, it is Equal Earth. Until January 2027 it was Equal Earth Map.
- Free: no account, no paywall.
- Visit counting uses GoatCounter with no cookies. Do not introduce cookie-based analytics for that job.
- Currently a static HTML/CSS/JS site on GitHub Pages. A backend was not ruled out.
- Whether source credits (Šavrič / Patterson / Jenny, Natural Earth, wall-map publishers) must stay visible was not locked; the shipped site currently credits them.

## Brand Commitments

Equal Earth Atlas, or Equal Earth for short. Equal Earth is the default projection.

## Evidence on Hand

- Equal Earth projection by Bojan Šavrič, Tom Patterson, and Bernhard Jenny
- Natural Earth 1:50 million vectors (`data/`)
- Patterson political wall map, public domain (`maps/political.jpg`)
- BMZ physical Equal Earth map (`maps/physical.jpg`)
- Live site: https://equalearthatlas.com/
- No testimonials, press quotes, or usage metrics are in the repo; do not invent them

## Product Principles

- Default to Equal Earth; Mercator exists to compare, not to replace.
- First visit should make the size distortion obvious; later visits should work as an atlas.
- Stay free and accountless.
- Do not use cookies to count visits.
