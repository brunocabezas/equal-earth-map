(() => {
  const root = document.documentElement;
  root.classList.add("js");

  const match = /(?:^|[?&])lang=([a-z]{2})(?:&|$)/.exec(location.search);
  let id = match && /^(en|es|fr|pt|ar|zh|ru)$/.test(match[1] ?? "") ? match[1] : "";
  if (!id) {
    try {
      id = localStorage.getItem("equal-earth-lang") || "";
    } catch {
      // Private mode can block storage; the URL and the browser language still apply.
    }
  }
  if (!id && typeof navigator !== "undefined") {
    const tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (const raw of tags) {
      const tag = String(raw || "")
        .toLowerCase()
        .replace(/_/g, "-");
      if (tag.indexOf("zh") === 0) {
        id = "zh";
        break;
      }
      const base = tag.split("-")[0] ?? "";
      if (/^(en|es|fr|pt|ar|ru)$/.test(base)) {
        id = base;
        break;
      }
    }
  }
  if (id === "ar") {
    root.lang = "ar";
    root.dir = "rtl";
  } else if (id === "zh") {
    root.lang = "zh-Hans";
  } else if (id && id !== "en") {
    root.lang = id;
  }
})();
