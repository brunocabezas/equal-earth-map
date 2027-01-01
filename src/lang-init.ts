(() => {
  const root = document.documentElement;
  root.classList.add("js");

  const locales = ["en", "es", "fr", "pt", "ar", "zh", "ru"];
  const isLocale = (value: string | null | undefined): value is string =>
    Boolean(value && locales.indexOf(value) !== -1);

  function parsePath(pathname: string) {
    const parts = pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    let lang = "en";
    let explicitLang = false;
    let index = 0;
    const first = parts[0];
    if (first && isLocale(first)) {
      lang = first;
      explicitLang = true;
      index = 1;
    }
    const country = parts[index] === "country" && parts[index + 1] ? parts[index + 1] : "";
    return { lang, country, explicitLang };
  }

  function formatPath(lang: string, country: string) {
    const parts: string[] = [];
    if (lang && lang !== "en") parts.push(lang);
    if (country) parts.push("country", country);
    return parts.length ? `/${parts.join("/")}/` : "/";
  }

  const params = new URLSearchParams(location.search);
  const path = parsePath(location.pathname);
  let lang = path.lang;
  let country = path.country;
  const queryLang = params.get("lang");
  const queryCountry = params.get("country");
  let redirect = false;
  if (queryLang && isLocale(queryLang)) {
    lang = queryLang;
    redirect = true;
  }
  if (queryCountry) {
    country = queryCountry;
    redirect = true;
  }
  if (redirect) {
    params.delete("lang");
    params.delete("country");
    const search = params.toString();
    location.replace(`${formatPath(lang, country)}${search ? `?${search}` : ""}${location.hash}`);
    return;
  }

  if (!path.explicitLang && (location.pathname === "/" || location.pathname === "/index.html") && !path.country) {
    let preferred = "";
    try {
      preferred = localStorage.getItem("equal-earth-lang") || "";
    } catch {
      // Private mode can block storage; the browser language still applies.
    }
    if (!preferred && typeof navigator !== "undefined") {
      const tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
      for (const raw of tags) {
        const tag = String(raw || "")
          .toLowerCase()
          .replace(/_/g, "-");
        if (tag.indexOf("zh") === 0) {
          preferred = "zh";
          break;
        }
        const base = tag.split("-")[0] ?? "";
        if (isLocale(base)) {
          preferred = base;
          break;
        }
      }
    }
    if (preferred && isLocale(preferred) && preferred !== "en") {
      location.replace(`${formatPath(preferred, "")}${location.search}${location.hash}`);
      return;
    }
  }

  const id = path.lang;
  if (id === "ar") {
    root.lang = "ar";
    root.dir = "rtl";
  } else if (id === "zh") {
    root.lang = "zh-Hans";
  } else if (id !== "en") {
    root.lang = id;
  }
})();
