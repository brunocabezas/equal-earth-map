const ATLAS_LAYER_ORDER: LayerName[] = ["countries", "lakes", "rivers", "cities", "labels", "graticule"];

const ATLAS_CENTER_LON: Record<AtlasCenterName, number> = {
  africa: 0,
  americas: -90,
  pacific: 150,
};

function defaultAtlasLayers(): LayerFlags {
  return {
    countries: true,
    lakes: false,
    rivers: false,
    cities: false,
    labels: false,
    graticule: false,
  };
}

function defaultAtlasCompareMode(): CompareMode {
  return "always";
}

function defaultAtlasProposal(): CompareProposal {
  return "overlay";
}

function defaultAtlasCenter(): number {
  return ATLAS_CENTER_LON.africa;
}

function isAtlasLayerName(value: string): value is LayerName {
  return (ATLAS_LAYER_ORDER as string[]).includes(value);
}

function isAtlasCenterName(value: string): value is AtlasCenterName {
  return value === "africa" || value === "americas" || value === "pacific";
}

function defaultAtlasLocale(): AtlasLocaleId {
  return "en";
}

const ATLAS_PATH_LOCALES: AtlasLocaleId[] = ["en", "es", "fr", "pt", "ar", "zh", "ru"];

function isAtlasPathLocale(value: string): value is AtlasLocaleId {
  return (ATLAS_PATH_LOCALES as string[]).includes(value);
}

function parseAtlasPath(pathname: string): { lang: AtlasLocaleId; country: string | null; explicitLang: boolean } {
  const parts = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  let lang: AtlasLocaleId = defaultAtlasLocale();
  let explicitLang = false;
  let index = 0;
  const first = parts[0];
  if (first && isAtlasPathLocale(first)) {
    lang = first;
    explicitLang = true;
    index = 1;
  }
  let country: string | null = null;
  if (parts[index] === "country" && parts[index + 1]) country = parts[index + 1] ?? null;
  return { lang, country, explicitLang };
}

function formatAtlasPath(lang: AtlasLocaleId, country: string | null): string {
  const parts: string[] = [];
  if (lang !== defaultAtlasLocale()) parts.push(lang);
  if (country) parts.push("country", country);
  return parts.length ? `/${parts.join("/")}/` : "/";
}

function localeFromAtlasPath(pathname: string): AtlasLocaleId {
  return parseAtlasPath(pathname).lang;
}

function slugifyPlaceName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function atlasCenterName(lon: number): AtlasCenterName | null {
  const entry = (Object.entries(ATLAS_CENTER_LON) as [AtlasCenterName, number][]).find(([, value]) => value === lon);
  return entry ? entry[0] : null;
}

function matchPlaceName(names: Iterable<string>, raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const slug = slugifyPlaceName(trimmed);
  const lower = trimmed.toLowerCase();
  let fallback: string | null = null;
  for (const name of names) {
    if (slug && slugifyPlaceName(name) === slug) return name;
    if (!fallback && name.toLowerCase() === lower) fallback = name;
  }
  return fallback;
}

function atlasAboutOpen(params: URLSearchParams): boolean {
  return params.get("about") === "open";
}

function parseAtlasUrl(search: string): AtlasUrlView {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const layers = defaultAtlasLayers();
  const on = params.get("on");
  if (on) {
    for (const token of on.split(",")) {
      const name = token.trim();
      if (isAtlasLayerName(name)) layers[name] = true;
    }
  }
  const off = params.get("off");
  if (off) {
    for (const token of off.split(",")) {
      const name = token.trim();
      if (isAtlasLayerName(name) && name !== "countries") layers[name] = false;
    }
  }
  const compare = params.get("compare");
  const center = params.get("center");
  let centerLon = defaultAtlasCenter();
  if (center && isAtlasCenterName(center)) centerLon = ATLAS_CENTER_LON[center];
  else if (center === "0" || center === "-90" || center === "150") centerLon = Number(center);
  const lang = params.get("lang");
  const path = parseAtlasPath(typeof location === "undefined" ? "/" : location.pathname);
  return {
    country: path.country || params.get("country"),
    compareMode: compare === "off" ? "off" : defaultAtlasCompareMode(),
    proposal: compare === "morph" || compare === "pair" ? compare : defaultAtlasProposal(),
    center: centerLon,
    layers,
    about: atlasAboutOpen(params),
    lang: path.explicitLang || path.country ? path.lang : lang && isAtlasLocale(lang) ? lang : path.lang,
  };
}

function formatAtlasSearch(
  state: Pick<AtlasState, "selected" | "compareMode" | "proposal" | "center" | "layers" | "about" | "lang">,
): string {
  const params = new URLSearchParams();
  if (state.proposal === "morph" || state.proposal === "pair") params.set("compare", state.proposal);
  else if (state.compareMode !== defaultAtlasCompareMode()) params.set("compare", state.compareMode);
  const center = atlasCenterName(state.center);
  if (center && center !== "africa") params.set("center", center);
  const defaults = defaultAtlasLayers();
  const off = ATLAS_LAYER_ORDER.filter((name) => !state.layers[name] && defaults[name]);
  const on = ATLAS_LAYER_ORDER.filter((name) => state.layers[name] && !defaults[name]);
  if (off.length) params.set("off", off.join(","));
  if (on.length) params.set("on", on.join(","));
  if (state.about) params.set("about", "open");
  return params.toString();
}
