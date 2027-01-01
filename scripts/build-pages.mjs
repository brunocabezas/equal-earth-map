#!/usr/bin/env node
// Writes language homes, country pages, country CSV/JSON, and the sitemap from the English template.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import * as d3 from "d3";
import * as topojson from "topojson-client";

const ROOT = path.resolve(import.meta.dirname, "..");
const SITE = "https://equalearthatlas.com";
const UPDATED = "2027-01-01";
const LICENSE = "https://creativecommons.org/publicdomain/zero/1.0/";
const LOCALES = ["en", "es", "fr", "pt", "ar", "zh", "ru"];
const HREFLANG = { en: "en", es: "es", fr: "fr", pt: "pt", ar: "ar", zh: "zh-Hans", ru: "ru" };
const MERCATOR_MAX_LAT = 87;

const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");

function unhashHtml(html) {
  const manifest = path.join(ROOT, "asset-manifest.json");
  if (!fs.existsSync(manifest)) return html;
  const previous = JSON.parse(fs.readFileSync(manifest, "utf8"));
  let next = html;
  for (const [from, to] of Object.entries(previous)) {
    next = next.replaceAll(`"/${to}"`, `"/${from}"`).replaceAll(`"/${to}?`, `"/${from}?`);
  }
  return next;
}
const write = (file, text) => {
  const full = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, text);
};
const escapeHtml = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const fill = (template, vars) =>
  template.replace(/\{(\w+)\}/g, (_, name) => (vars[name] == null ? `{${name}}` : String(vars[name])));
const hash = (text) => `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;

function loadI18n() {
  const messages = {};
  for (const lang of LOCALES) {
    const pack = { console, window: {} };
    vm.createContext(pack);
    vm.runInContext(read(`dist/i18n/${lang}.js`), pack);
    messages[lang] = pack.window.ATLAS_PACK;
  }
  const context = { console };
  vm.createContext(context);
  const source = read("dist/i18n.js").replace(
    /applyAtlasLocale\(localeFromPath\(location\.pathname\), \{ persist: false \}\);/,
    "",
  );
  vm.runInContext(
    `${source}\nthis.ATLAS_LOCALE_META = ATLAS_LOCALE_META;\nthis.ATLAS_LOCALE_ORDER = ATLAS_LOCALE_ORDER;`,
    context,
  );
  context.ATLAS_MESSAGES = messages;
  return context;
}

function slugify(name) {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function pagePath(lang, country) {
  const parts = [];
  if (lang !== "en") parts.push(lang);
  if (country) parts.push("country", country);
  return parts.length ? `/${parts.join("/")}/` : "/";
}

function pageUrl(lang, country) {
  return `${SITE}${pagePath(lang, country)}`;
}

function equatorAnchor(projection, lon0) {
  const origin = projection([lon0, 0]);
  const east = projection([lon0 + 1, 0]);
  if (!origin || !east) return null;
  return { origin, pxPerDeg: Math.hypot(east[0] - origin[0], east[1] - origin[1]) };
}

function alignProjectionTo(source, target, width, height, lon0) {
  const desired = equatorAnchor(target, lon0);
  if (!desired) return source;
  source.translate([width / 2, height / 2]);
  const first = equatorAnchor(source, lon0);
  if (!first || first.pxPerDeg <= 0) return source;
  source.scale((source.scale() * desired.pxPerDeg) / first.pxPerDeg);
  const origin = source([lon0, 0]);
  if (origin) {
    const t = source.translate();
    source.translate([t[0] + desired.origin[0] - origin[0], t[1] + desired.origin[1] - origin[1]]);
  }
  const extra = Math.max(width, height) * 4;
  source.clipExtent([
    [-extra, -extra],
    [width + extra, height + extra],
  ]);
  return source;
}

function mercatorWorld() {
  return {
    type: "Polygon",
    coordinates: [
      [
        [-180, -MERCATOR_MAX_LAT],
        [180, -MERCATOR_MAX_LAT],
        [180, MERCATOR_MAX_LAT],
        [-180, MERCATOR_MAX_LAT],
        [-180, -MERCATOR_MAX_LAT],
      ],
    ],
  };
}

function measureCountries() {
  const topology = JSON.parse(read("data/countries-50m.json"));
  const collection = topojson.feature(topology, topology.objects.countries);
  const ee = d3.geoEqualEarth().fitExtent(
    [
      [20, 20],
      [420, 420],
    ],
    { type: "Sphere" },
  );
  const merc = d3.geoMercator().fitExtent(
    [
      [20, 20],
      [420, 420],
    ],
    mercatorWorld(),
  );
  alignProjectionTo(merc, ee, 440, 440, 0);
  const eePath = d3.geoPath(ee);
  const mercPath = d3.geoPath(merc);
  const rows = collection.features
    .map((feature) => {
      const name = feature.properties.name;
      const trueKm2 = d3.geoArea(feature) * 6371.0088 * 6371.0088;
      const eeArea = Math.abs(eePath.area(feature));
      const mercArea = Math.abs(mercPath.area(feature));
      const ratio = eeArea > 1 ? mercArea / eeArea : null;
      return {
        name,
        slug: slugify(name),
        true_km2: Math.round(trueKm2),
        mercator_ratio: Number.isFinite(ratio) && ratio !== null && ratio > 0 ? Number(ratio.toFixed(4)) : null,
        // Unrounded for the atlas, which multiplies the two.
        size: [Number(trueKm2.toFixed(3)), ratio !== null && ratio > 0 ? Number(ratio.toPrecision(10)) : null],
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  const slugs = new Set();
  for (const row of rows) {
    if (!row.slug) throw new Error(`Empty slug for ${row.name}`);
    if (slugs.has(row.slug)) throw new Error(`Duplicate slug ${row.slug}`);
    slugs.add(row.slug);
  }
  return rows;
}

/** The atlas reads the sizes from here: measuring them in the browser held up phones for most of a second. */
function writeAtlasSizes(rows) {
  const sizes = Object.fromEntries(rows.map((row) => [row.name, row.size]));
  write("dist/sizes.js", `window.ATLAS_SIZES = ${JSON.stringify(sizes)};\n`);
}

function csvCell(value, { numeric = false } = {}) {
  if (value == null || value === "") return "";
  const text = String(value);
  if (numeric) return text;
  const guarded = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  if (/[",\r\n]/.test(guarded)) return `"${guarded.replaceAll('"', '""')}"`;
  return guarded;
}

function writeDownloads(rows, version) {
  const header = {
    source: `${SITE}/`,
    updated: UPDATED,
    license: LICENSE,
    version,
  };
  const csv = [
    "\uFEFFname,slug,true_km2,mercator_ratio",
    ...rows.map((row) =>
      [
        csvCell(row.name),
        csvCell(row.slug),
        csvCell(row.true_km2, { numeric: true }),
        csvCell(row.mercator_ratio, { numeric: true }),
      ].join(","),
    ),
  ].join("\r\n");
  write("data/countries.csv", `${csv}\r\n`);
  const published = rows.map(({ name, slug, true_km2, mercator_ratio }) => ({ name, slug, true_km2, mercator_ratio }));
  write("data/countries.json", `${JSON.stringify({ ...header, countries: published }, null, 2)}\n`);
  fs.rmSync(path.join(ROOT, "data/countries"), { recursive: true, force: true });
  for (const row of published) {
    write(`data/countries/${row.slug}.json`, `${JSON.stringify({ ...header, country: row }, null, 2)}\n`);
  }
}

function formatArea(area, locale) {
  return new Intl.NumberFormat(locale, { numberingSystem: "latn" }).format(area);
}

function formatFactor(n) {
  if (n >= 40) return String(Math.round(n));
  if (n >= 10) return n.toFixed(0);
  if (n >= 2) return n.toFixed(1);
  return n.toFixed(2);
}

function sizeNote(copy, ratio) {
  if (ratio == null || !Number.isFinite(ratio) || ratio <= 0) return null;
  if (ratio > 1) return fill(copy.looksLarger, { n: formatFactor(ratio) });
  if (ratio < 1) return fill(copy.looksSmaller, { n: formatFactor(1 / ratio) });
  return null;
}

const DESCRIPTION_PAD = {
  en: [" Natural Earth data.", " Figures come from Natural Earth 1:50 million."],
  es: [" Datos de Natural Earth.", " Las cifras salen de Natural Earth 1:50 millones."],
  fr: [" Données Natural Earth.", " Les chiffres viennent de Natural Earth 1:50 millions."],
  pt: [" Dados do Natural Earth.", " Os números vêm do Natural Earth 1:50 milhões."],
  ar: [" بيانات Natural Earth.", " الأرقام من Natural Earth بمقياس 1:50 مليون."],
  zh: [" 数据来自 Natural Earth。", " 数字来自 Natural Earth 1:50 million。"],
  ru: [" Данные Natural Earth.", " Цифры взяты из Natural Earth 1:50 млн."],
};

function countryDescription(copy, meta, row) {
  const area = formatArea(row.true_km2, meta.bcp47);
  const note = sizeNote(copy, row.mercator_ratio);
  const vars = { name: row.name, area, note: note ?? "" };
  const candidates = note
    ? [fill(copy.countryDescRatio, vars), fill(copy.countryDescShort, vars)]
    : [fill(copy.countryDescSame, vars), fill(copy.countryDescShort, vars)];
  const fit = candidates.find((text) => text.length >= 110 && text.length <= 160);
  if (fit) return fit;
  for (const text of candidates) {
    if (text.length > 160) continue;
    let padded = text;
    for (const pad of DESCRIPTION_PAD[meta.id]) {
      padded = `${padded}${pad}`;
      if (padded.length >= 110 && padded.length <= 160) return padded;
    }
    while (padded.length < 110) {
      padded = `${padded}${DESCRIPTION_PAD[meta.id][0]}`;
      if (padded.length > 160) break;
    }
    if (padded.length >= 110 && padded.length <= 160) return padded;
  }
  throw new Error(
    `No description fits for ${row.slug} ${meta.id}: ${candidates.map((text) => `${text.length}:${text}`).join(" | ")}`,
  );
}

function applyMessages(html, copy) {
  let next = html.replace(
    /<([a-z0-9]+)([^>]*?)\sdata-i18n="([A-Za-z0-9]+)"([^>]*)>([\s\S]*?)<\/\1\s*>/g,
    (full, tag, before, key, after, inner) => {
      const value = copy[key];
      if (typeof value !== "string") return full;
      if (/<[a-z]/i.test(inner)) return full;
      return `<${tag}${before} data-i18n="${key}"${after}>${escapeHtml(value)}</${tag}>`;
    },
  );
  next = next.replace(/aria-label="[^"]*"([^>]*data-i18n-aria="([A-Za-z0-9]+)")/g, (full, rest, key) => {
    const value = copy[key];
    return typeof value === "string" ? `aria-label="${escapeHtml(value)}"${rest}` : full;
  });
  next = next.replace(/(data-i18n-aria="([A-Za-z0-9]+)"[^>]*?)aria-label="[^"]*"/g, (full, rest, key) => {
    const value = copy[key];
    return typeof value === "string" ? `${rest}aria-label="${escapeHtml(value)}"` : full;
  });
  next = next.replace(/placeholder="[^"]*"([^>]*data-i18n-placeholder="([A-Za-z0-9]+)")/g, (full, rest, key) => {
    const value = copy[key];
    return typeof value === "string" ? `placeholder="${escapeHtml(value)}"${rest}` : full;
  });
  next = next.replace(/title="[^"]*"([^>]*data-i18n-title="([A-Za-z0-9]+)")/g, (full, rest, key) => {
    const value = copy[key];
    return typeof value === "string" ? `title="${escapeHtml(value)}"${rest}` : full;
  });
  return next;
}

function hreflangLinks(country) {
  const lines = [
    `    <link rel="alternate" hreflang="x-default" href="${pageUrl("en", country)}" />`,
    ...LOCALES.map(
      (lang) => `    <link rel="alternate" hreflang="${HREFLANG[lang]}" href="${pageUrl(lang, country)}" />`,
    ),
  ];
  return lines.join("\n");
}

function replaceHead(html, { title, description, canonical, lang, country, ogLocale, otherLocales }) {
  let next = html;
  next = next.replace(
    /<html lang="[^"]*"(?: dir="[^"]*")?>/,
    lang === "ar" ? '<html lang="ar" dir="rtl">' : `<html lang="${lang === "zh" ? "zh-Hans" : lang}">`,
  );
  next = next.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  next = next.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta\n      name="description"\n      content="${escapeHtml(description)}"\n    />`,
  );
  next = next.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`);
  next = next.replace(
    /(?: {4}<link rel="alternate" hreflang="[^"]+" href="[^"]+" \/>\n)+/,
    `${hreflangLinks(country)}\n`,
  );
  next = next.replace(
    /<meta property="og:locale" content="[^"]*" \/>/,
    `<meta property="og:locale" content="${ogLocale}" />`,
  );
  next = next.replace(
    /(?: {4}<meta property="og:locale:alternate" content="[^"]*" \/>\n)+/,
    `${otherLocales.map((locale) => `    <meta property="og:locale:alternate" content="${locale}" />`).join("\n")}\n`,
  );
  next = next.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  next = next.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta\n      property="og:description"\n      content="${escapeHtml(description)}"\n    />`,
  );
  next = next.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonical}" />`,
  );
  next = next.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  next = next.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta\n      name="twitter:description"\n      content="${escapeHtml(description)}"\n    />`,
  );
  return next;
}

function stampJsonLd(html, { copy, meta, title, description, canonical, country }) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_, body) => {
    const graph = JSON.parse(body);
    for (const node of graph["@graph"] ?? []) {
      if (node["@type"] === "WebSite") node.inLanguage = meta.bcp47;
      if (node["@type"] === "WebApplication") {
        node.description = copy.jsonLdAppDescription;
        node.inLanguage = meta.bcp47;
        node.url = canonical;
      }
      if (node["@type"] === "WebPage") {
        node.name = title;
        node.url = canonical;
        node.description = description;
        node.keywords = copy.jsonLdKeywords;
        if (country) node.about = { "@type": "Place", name: country.name };
      }
      if (node["@type"] === "Dataset") {
        node.description = copy.jsonLdDatasetDescription;
        node.distribution = [
          {
            "@type": "DataDownload",
            name: copy.downloadCsvFile,
            encodingFormat: "text/csv",
            contentUrl: `${SITE}/data/countries.csv`,
          },
          {
            "@type": "DataDownload",
            name: copy.downloadJsonFile,
            encodingFormat: "application/json",
            contentUrl: `${SITE}/data/countries.json`,
          },
        ];
      }
      if (node["@type"] === "FAQPage") {
        node.mainEntity = copy.faq.map((item) => ({
          "@type": "Question",
          name: item.name,
          acceptedAnswer: { "@type": "Answer", text: item.text },
        }));
      }
    }
    const pretty = `${JSON.stringify(graph, null, 2)}\n`;
    return `<script type="application/ld+json">\n${pretty}      </script>`;
  });
}

function stampCsp(html) {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const hashes = [];
  for (const [, attrs, body] of scripts) {
    if (/\bsrc\s*=/.test(attrs)) continue;
    hashes.push(hash(body));
  }
  return html.replace(
    /script-src 'self' https:\/\/gc\.zgo\.at '[^']+'/,
    `script-src 'self' https://gc.zgo.at ${hashes.join(" ")}`,
  );
}

function stampLanguageChrome(html, lang, meta) {
  let next = html.replace(/src="\/dist\/i18n\/[a-z]{2}(?:\.[a-f0-9]+)?\.js"/, `src="/dist/i18n/${lang}.js"`);
  next = next.replace(/(<a class="brand" id="brand-home" href=")[^"]*"/, `$1${pagePath(lang, null)}"`);
  next = next.replace(/(<span class="label-full" id="lang-label-full">)[^<]*/, `$1${escapeHtml(meta.nativeName)}`);
  next = next.replace(/(<span class="label-short" id="lang-label-short">)[^<]*/, `$1${escapeHtml(meta.shortLabel)}`);
  return next.replace(/<button\b([^>]*\bdata-lang="([a-z]{2})"[^>]*)>/g, (full, attrs, id) => {
    const nextAttrs = attrs
      .replace(/class="menu-item(?: is-active)?"/, id === lang ? 'class="menu-item is-active"' : 'class="menu-item"')
      .replace(/aria-checked="(?:true|false)"/, id === lang ? 'aria-checked="true"' : 'aria-checked="false"');
    return `<button${nextAttrs}>`;
  });
}

function stampCountry(html, { copy, meta, row }) {
  const note = sizeNote(copy, row.mercator_ratio);
  const explain = note
    ? fill(copy.countryExplainOn, { name: row.name, note })
    : fill(copy.countryExplainSame, { name: row.name });
  const area = formatArea(row.true_km2, meta.bcp47);
  const measures = [`<div><dt>${escapeHtml(copy.trueArea)}</dt><dd>${escapeHtml(`${area} km²`)}</dd></div>`];
  if (row.mercator_ratio) {
    const looks = formatArea(Math.round(row.true_km2 * row.mercator_ratio), meta.bcp47);
    measures.push(`<div><dt>${escapeHtml(copy.looksMercator)}</dt><dd>~${escapeHtml(`${looks} km²`)}</dd></div>`);
  }
  const article = `    <article class="country-static" id="country-static">
      <h1 id="country-static-title">${escapeHtml(row.name)}</h1>
      <p id="country-static-lead">${escapeHtml(copy.countryStaticLead)}</p>
      <p id="country-static-explain">${escapeHtml(explain)}</p>
      <dl id="country-static-measures">${measures.join("")}</dl>
      <p>
        <a id="country-static-json" href="/data/countries/${row.slug}.json" download="${row.slug}.json">${escapeHtml(copy.downloadCountryJson)}</a>
      </p>
    </article>`;
  let next = html.replace(/<article class="country-static" id="country-static" hidden>[\s\S]*?<\/article>/, article);
  next = next.replace(/<h1>Equal Earth<\/h1>/, `<p class="brand-name">Equal Earth</p>`);
  return next;
}

function cleanGenerated() {
  for (const lang of LOCALES) {
    if (lang === "en") continue;
    fs.rmSync(path.join(ROOT, lang), { recursive: true, force: true });
  }
  fs.rmSync(path.join(ROOT, "country"), { recursive: true, force: true });
}

function writeSitemap(rows) {
  const urls = [];
  const add = (country) => {
    for (const lang of LOCALES) {
      const loc = pageUrl(lang, country);
      const alts = [
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl("en", country)}" />`,
        ...LOCALES.map(
          (id) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[id]}" href="${pageUrl(id, country)}" />`,
        ),
      ].join("\n");
      urls.push(`  <url>\n    <loc>${loc}</loc>\n    <lastmod>${UPDATED}</lastmod>\n${alts}\n  </url>`);
    }
  };
  add(null);
  for (const row of rows) add(row.slug);
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
  );
}

function assertMeta(title, description, seenTitles, seenDescriptions, label) {
  if (title.length > 60) throw new Error(`${label}: title is ${title.length} characters`);
  if (description.length < 110 || description.length > 160) {
    throw new Error(`${label}: description is ${description.length} characters`);
  }
  if (seenTitles.has(title)) throw new Error(`${label}: duplicate title ${title}`);
  if (seenDescriptions.has(description)) throw new Error(`${label}: duplicate description ${description}`);
  seenTitles.add(title);
  seenDescriptions.add(description);
}

const i18n = loadI18n();
const version = (() => {
  const match = /tag:\s*"([^"]+)"/.exec(read("version.js"));
  return match?.[1] && match[1] !== "local" ? match[1] : "local";
})();
const rows = measureCountries();
writeAtlasSizes(rows);
writeDownloads(rows, version);
cleanGenerated();

const template = unhashHtml(read("index.html"));

for (const lang of LOCALES) {
  const copy = i18n.ATLAS_MESSAGES[lang];
  const meta = i18n.ATLAS_LOCALE_META[lang];
  const otherLocales = LOCALES.filter((id) => id !== lang).map((id) => i18n.ATLAS_LOCALE_META[id].ogLocale);
  const seenTitles = new Set();
  const seenDescriptions = new Set();
  const homeTitle = copy.metaTitle;
  const homeDescription = copy.metaDescription;
  assertMeta(homeTitle, homeDescription, seenTitles, seenDescriptions, `${lang} home`);
  let home = applyMessages(template, copy);
  home = replaceHead(home, {
    title: homeTitle,
    description: homeDescription,
    canonical: pageUrl(lang, null),
    lang,
    country: null,
    ogLocale: meta.ogLocale,
    otherLocales,
  });
  home = stampLanguageChrome(home, lang, meta);
  home = stampJsonLd(home, {
    copy,
    meta,
    title: homeTitle,
    description: homeDescription,
    canonical: pageUrl(lang, null),
    country: null,
  });
  home = stampCsp(home);
  if (lang !== "en") write(`${lang}/index.html`, home);

  for (const row of rows) {
    const title = fill(copy.selectedTitle, { name: row.name });
    const description = countryDescription(copy, meta, row);
    assertMeta(title, description, seenTitles, seenDescriptions, `${lang} ${row.slug}`);
    let page = applyMessages(template, copy);
    page = replaceHead(page, {
      title,
      description,
      canonical: pageUrl(lang, row.slug),
      lang,
      country: row.slug,
      ogLocale: meta.ogLocale,
      otherLocales,
    });
    page = stampLanguageChrome(page, lang, meta);
    page = stampCountry(page, { copy, meta, row });
    page = stampJsonLd(page, {
      copy,
      meta,
      title,
      description,
      canonical: pageUrl(lang, row.slug),
      country: row,
    });
    page = stampCsp(page);
    const dir = lang === "en" ? `country/${row.slug}/index.html` : `${lang}/country/${row.slug}/index.html`;
    write(dir, page);
  }
}

writeSitemap(rows);
console.log(
  `Wrote ${LOCALES.length} language homes, ${LOCALES.length * rows.length} country pages, and country downloads`,
);
