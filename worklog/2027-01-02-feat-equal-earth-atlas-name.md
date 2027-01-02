# feat/equal-earth-atlas-name

- **Goal:** the site's name matches its address, equalearthatlas.com.
- **Status:** ready for review

## Decisions

- 2027-01-02: the public name is Equal Earth Atlas. This replaces the earlier decision in `PRODUCT.md`, which kept Equal Earth Map as the name and the address as only an address.
- 2027-01-02: titles start with the name, and keep "true size", "world map" and "projection", the words people search for. Each is at most 60 characters.
- 2027-01-02: the header shows the whole name from 900px. Below that it stays Equal Earth, because the longer name wraps the words in the buttons in Spanish, French, Chinese and Russian.
- 2027-01-02: the structured data lists Equal Earth Map as another name, for people who know the old one.
- 2027-01-02: the README files, `AGENTS.md` and the title of `DESIGN.md` keep Equal Earth Map, the name of the repository.
- 2027-01-02: this branch sits on `fix/layers-menu-height` (#69), so that one preview shows everything.

## Done

- New titles in seven languages, on country pages, on the not-found page, and in the previews that other sites show for a link.
- New name in the web app manifest, `llms.txt` and the header.
- On country pages the name in the header was small on wide screens and missing on phones. It now looks as it does on the home page.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass (40 browser checks).
- Header in seven languages from 721 to 1150px: no more buttons wrap than before, and nothing overflows. Also looked at 320, 375 and 1280px.
- Not tested on a real phone.

## Open questions / follow-ups

- "À propos", "О проекте" and two others still wrap between 721 and about 830px. They did so before this change.
