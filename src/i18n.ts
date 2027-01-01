const ATLAS_LOCALE_ORDER: AtlasLocaleId[] = ["en", "es", "fr", "pt", "ar", "zh", "ru"];
const ATLAS_LANG_STORAGE = "equal-earth-lang";

const ATLAS_LOCALE_META: Record<AtlasLocaleId, AtlasLocaleMeta> = {
  en: { id: "en", bcp47: "en", ogLocale: "en_US", dir: "ltr", nativeName: "English", shortLabel: "EN" },
  es: { id: "es", bcp47: "es", ogLocale: "es_ES", dir: "ltr", nativeName: "Español", shortLabel: "ES" },
  fr: { id: "fr", bcp47: "fr", ogLocale: "fr_FR", dir: "ltr", nativeName: "Français", shortLabel: "FR" },
  pt: { id: "pt", bcp47: "pt", ogLocale: "pt_BR", dir: "ltr", nativeName: "Português", shortLabel: "PT" },
  ar: { id: "ar", bcp47: "ar", ogLocale: "ar_AR", dir: "rtl", nativeName: "العربية", shortLabel: "AR" },
  zh: { id: "zh", bcp47: "zh-Hans", ogLocale: "zh_CN", dir: "ltr", nativeName: "中文", shortLabel: "ZH" },
  ru: { id: "ru", bcp47: "ru", ogLocale: "ru_RU", dir: "ltr", nativeName: "Русский", shortLabel: "RU" },
};

let atlasLocale: AtlasLocaleId = "en";
const atlasLocaleListeners: Array<(id: AtlasLocaleId) => void> = [];

function isAtlasLocale(value: string | null | undefined): value is AtlasLocaleId {
  return (
    value === "en" ||
    value === "es" ||
    value === "fr" ||
    value === "pt" ||
    value === "ar" ||
    value === "zh" ||
    value === "ru"
  );
}

function atlasLocaleMeta(id: AtlasLocaleId = atlasLocale): AtlasLocaleMeta {
  return ATLAS_LOCALE_META[id];
}

function atlasMessages(_id: AtlasLocaleId = atlasLocale): AtlasMessages {
  const pack = window.ATLAS_PACK;
  if (!pack) throw new Error("Language pack is missing");
  return pack;
}

function currentAtlasLocale(): AtlasLocaleId {
  return atlasLocale;
}

function fillAtlasText(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = vars[name];
    return value == null ? `{${name}}` : String(value);
  });
}

function t(key: keyof AtlasMessages, vars?: Record<string, string | number>): string {
  const value = atlasMessages()[key];
  if (typeof value !== "string") return "";
  return fillAtlasText(value, vars);
}

function matchAtlasLocale(tag: string): AtlasLocaleId | null {
  const lower = tag.trim().toLowerCase().replace(/_/g, "-");
  if (!lower) return null;
  if (lower.startsWith("zh")) return "zh";
  const base = lower.split("-")[0];
  return isAtlasLocale(base) ? base : null;
}

function localeFromSearch(search: string): AtlasLocaleId | null {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const raw = params.get("lang");
  return raw && isAtlasLocale(raw) ? raw : null;
}

function localeFromPath(pathname: string): AtlasLocaleId {
  const first = pathname.split("/").filter(Boolean)[0];
  return first && isAtlasLocale(first) ? first : "en";
}

function storedAtlasLocale(): AtlasLocaleId | null {
  try {
    const raw = localStorage.getItem(ATLAS_LANG_STORAGE);
    return raw && isAtlasLocale(raw) ? raw : null;
  } catch {
    return null;
  }
}

function persistAtlasLocale(id: AtlasLocaleId) {
  try {
    localStorage.setItem(ATLAS_LANG_STORAGE, id);
  } catch {
    // Private mode can block storage; URL still carries the language.
  }
}

function browserAtlasLocale(): AtlasLocaleId | null {
  const tags = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of tags) {
    const match = matchAtlasLocale(tag);
    if (match) return match;
  }
  return null;
}

function resolveAtlasLocale(urlLang: AtlasLocaleId | null): AtlasLocaleId {
  return urlLang || storedAtlasLocale() || browserAtlasLocale() || "en";
}

function formatAtlasNumber(value: number): string {
  const locale = atlasLocaleMeta().bcp47;
  return new Intl.NumberFormat(locale, { numberingSystem: "latn" }).format(value);
}

function setMetaContent(selector: string, content: string, attr = "content") {
  const node = document.head.querySelector(selector);
  if (node) node.setAttribute(attr, content);
}

function applyAtlasSeo() {
  const meta = atlasLocaleMeta();
  const copy = atlasMessages();
  const root = document.documentElement;
  root.lang = meta.bcp47;
  root.dir = meta.dir;
  document.title = copy.metaTitle;
  setMetaContent('meta[name="description"]', copy.metaDescription);
  setMetaContent('meta[property="og:locale"]', meta.ogLocale);
  setMetaContent('meta[property="og:title"]', copy.metaTitle);
  setMetaContent('meta[property="og:description"]', copy.metaDescription);
  setMetaContent('meta[property="og:image:alt"]', copy.ogImageAlt);
  setMetaContent('meta[name="twitter:title"]', copy.metaTitle);
  setMetaContent('meta[name="twitter:description"]', copy.metaDescription);
  setMetaContent('meta[name="twitter:image:alt"]', copy.ogImageAlt);
  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove());
  for (const id of ATLAS_LOCALE_ORDER) {
    if (id === meta.id) continue;
    const tag = document.createElement("meta");
    tag.setAttribute("property", "og:locale:alternate");
    tag.setAttribute("content", ATLAS_LOCALE_META[id].ogLocale);
    document.head.append(tag);
  }
  const ld = document.querySelector("script[type='application/ld+json']");
  if (!(ld instanceof HTMLScriptElement)) return;
  try {
    const graph = JSON.parse(ld.textContent || "") as {
      "@graph"?: Array<Record<string, unknown>>;
    };
    const nodes = graph["@graph"];
    if (!Array.isArray(nodes)) return;
    for (const node of nodes) {
      if (node["@type"] === "WebSite") {
        node.inLanguage = meta.bcp47;
      }
      if (node["@type"] === "WebApplication") {
        node.description = copy.jsonLdAppDescription;
        node.inLanguage = meta.bcp47;
      }
      if (node["@type"] === "WebPage") {
        node.name = copy.metaTitle;
        node.description = copy.metaDescription;
        node.keywords = copy.jsonLdKeywords;
      }
      if (node["@type"] === "Dataset") {
        node.description = copy.jsonLdDatasetDescription;
      }
      if (node["@type"] === "FAQPage" && Array.isArray(node.mainEntity)) {
        node.mainEntity = copy.faq.map((item) => ({
          "@type": "Question",
          name: item.name,
          acceptedAnswer: { "@type": "Answer", text: item.text },
        }));
      }
    }
    ld.textContent = JSON.stringify(graph);
  } catch {
    // Leave committed JSON-LD if parsing fails.
  }
}

function applyAtlasChrome() {
  const copy = atlasMessages();
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (!key || !(key in copy)) return;
    const value = copy[key as keyof AtlasMessages];
    if (typeof value === "string") node.textContent = value;
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((node) => {
    const key = node.dataset.i18nAria;
    if (!key || !(key in copy)) return;
    const value = copy[key as keyof AtlasMessages];
    if (typeof value === "string") node.setAttribute("aria-label", value);
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-title]").forEach((node) => {
    const key = node.dataset.i18nTitle;
    if (!key || !(key in copy)) return;
    const value = copy[key as keyof AtlasMessages];
    if (typeof value === "string") node.setAttribute("title", value);
  });
  document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (!key || !(key in copy)) return;
    const value = copy[key as keyof AtlasMessages];
    if (typeof value === "string") node.placeholder = value;
  });
  const langFull = document.getElementById("lang-label-full");
  const langShort = document.getElementById("lang-label-short");
  if (langFull) langFull.textContent = atlasLocaleMeta().nativeName;
  if (langShort) langShort.textContent = atlasLocaleMeta().shortLabel;
  document.querySelectorAll<HTMLElement>("[data-lang]").forEach((node) => {
    const on = node.dataset.lang === atlasLocale;
    node.classList.toggle("is-active", on);
    node.setAttribute("aria-checked", String(on));
  });
}

function applyAtlasLocale(id: AtlasLocaleId, { persist = true } = {}) {
  atlasLocale = id;
  if (persist) persistAtlasLocale(id);
  applyAtlasSeo();
  applyAtlasChrome();
  for (const listener of atlasLocaleListeners) listener(id);
}

function onAtlasLocaleChange(listener: (id: AtlasLocaleId) => void) {
  atlasLocaleListeners.push(listener);
}

applyAtlasLocale(localeFromPath(location.pathname), { persist: false });
