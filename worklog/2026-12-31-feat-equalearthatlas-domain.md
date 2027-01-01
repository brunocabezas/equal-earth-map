# feat/equalearthatlas-domain

- **Goal:** move the site from trueearthmap.com to equalearthatlas.com. "True" claims more than any flat map can deliver, and the new name matches the public name.
- **Status:** ready for review. Merge it during the domain switch below, not before.

## Decisions

- 2026-12-31: the public name stays Equal Earth / Equal Earth Map. Only the URL changes.
- 2026-12-31: "true size" stays in the copy. It is a claim about area, which Equal Earth keeps.
- 2026-12-31: the GoatCounter site stays `equal-earth-map`, so the visit history continues.
- 2026-12-31: worklogs of earlier branches keep the old address.
- 2027-01-01: Cloudflare's free plan serves the old domain's redirect, because it keeps the path and query.
- 2027-01-01: the release that carries this is v2.0.0. A changed published URL is a major version.
- 2027-01-01: no release before the switch. The country and language pages from #55 are not live yet, so they can appear for the first time on the new domain.
- 2027-01-01: redone on `master` after #57, because #53 to #57 conflicted with it and added pages on the old domain.

## Done

- Canonical, `hreflang`, Open Graph, X card, JSON-LD, sitemap, `robots.txt`, `llms.txt`, 404, home links, country and language pages, downloads, and docs use `https://equalearthatlas.com/`.
- The CSP hash in `index.html` matches the new JSON-LD, and the share image shows the new address.

## Domain switch

Merging changes nothing live. The site deploys with Actions, so GitHub ignores the `CNAME` file: the live domain is the one in Settings → Pages.

Prepare, with no effect on the live site. Done on 2027-01-01; the switch waits until about 2027-01-03, because resolvers can keep the old nameservers for up to 48 hours:

1. GoDaddy, equalearthatlas.com: change the forwarding from permanent (301) to temporary (302). Browsers keep a 301, and one that did will loop between the two domains after the switch.
2. Cloudflare, trueearthmap.com: add the domain with the four GitHub Pages A records (185.199.108.153 to 185.199.111.153), the `www` CNAME to `brunocabezas.github.io`, both "DNS only", and the `google-site-verification` TXT record. Then move the nameservers from GoDaddy.
3. Cloudflare, Redirect Rules: all incoming requests, dynamic 301 to `concat("https://equalearthatlas.com", http.request.uri.path)`, preserve query string. Leave it disabled.

Switch, in one sitting:

4. GoDaddy, equalearthatlas.com: remove the forwarding and add the same A records and `www` CNAME.
5. GitHub, Settings → Pages: set the custom domain to equalearthatlas.com. trueearthmap.com stops serving the site here.
6. Cloudflare: proxy the trueearthmap.com A and `www` records, and enable the rule.
7. GitHub Pages: when the certificate is ready, enforce HTTPS.
8. Merge this and publish v2.0.0. Doing it earlier points the canonical at a domain that redirects back, and GoatCounter splits visits by query string, because it only uses the canonical when the hostname matches.
9. Search Console: verify equalearthatlas.com with the same Google account, run Change of Address from trueearthmap.com, and submit the new sitemap.

## Verification

- `bun run check`, `bun run build`, and `bun run check:dist` pass.
- The build writes 1,694 pages and sitemap entries, all on the new domain. Nothing it writes mentions the old one.
- Headless Chrome with equalearthatlas.com mapped to a local server, and trueearthmap.com to a local copy of the Cloudflare rule: `/?lang=es&compare=pair` opens `/es/?compare=pair`, and `/?lang=fr&country=brazil&on=lakes` opens `/fr/country/brazil/?on=lakes`.
- Local redirect test: a browser that cached the old 301 fails with `ERR_TOO_MANY_REDIRECTS` after the switch; a fresh one loads the site.

## Open questions / follow-ups

- Search Console steps and keeping trueearthmap.com registered and redirecting until at least January 2028: issue #31.
- The language choice is in `localStorage`, so returning visitors choose it again once on the new domain.
