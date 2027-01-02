(() => {
  function requireElement<T extends HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Missing #${id}`);
    return el as T;
  }

  const DATA_TIMEOUT_MS = 15000;

  async function fetchJson<T>(url: string, priority: RequestPriority = "auto"): Promise<T> {
    const response = await fetch(url, { signal: AbortSignal.timeout(DATA_TIMEOUT_MS), priority });
    if (!response.ok) throw new Error(`${url} ${response.status}`);
    return (await response.json()) as T;
  }

  function focusOverlayControl(el: HTMLElement | null) {
    if (!el) return;
    const apply = () => {
      el.focus({ preventScroll: true });
      if (el.classList.contains("is-overlay-focus")) return;
      el.classList.add("is-overlay-focus");
      el.addEventListener("blur", () => el.classList.remove("is-overlay-focus"), { once: true });
    };
    apply();
    requestAnimationFrame(apply);
  }

  function isWallLayer(value: string | undefined): value is WallLayer {
    return value === "political" || value === "physical";
  }

  function isLayerName(value: string | undefined): value is LayerName {
    return (
      value === "countries" ||
      value === "lakes" ||
      value === "rivers" ||
      value === "cities" ||
      value === "labels" ||
      value === "graticule"
    );
  }

  function isZoomAction(value: string | undefined): value is ZoomAction {
    return value === "in" || value === "out" || value === "home";
  }

  function isPlaceList(value: unknown): value is Place[] {
    return Array.isArray(value);
  }

  const PALETTE = [
    "#ffddd2",
    "#f3cfc0",
    "#e8c4b4",
    "#f5d4c8",
    "#d4e8ea",
    "#c5ddd6",
    "#b8d4cc",
    "#cfe0dc",
    "#e8d0c4",
    "#dcc8bc",
    "#c9d8d2",
    "#e4ddd4",
    "#ffd8cc",
    "#d0ddd8",
    "#ecd4c8",
  ] as const;
  function cssToken(name: string, fallback: string) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  const OVERLAY_HOVER_MIN_FACTOR = 1.5;
  const OVERLAY_DIM_ALPHA = 0.5;
  const MAP = {
    ocean: cssToken("--ocean", "#b9d2df"),
    lake: cssToken("--lake", "#8fb8cc"),
    river: cssToken("--ocean-deep", "#6a9bb0"),
    sphere: cssToken("--sphere", "#7f9aa8"),
    countryStroke: cssToken("--country-stroke", "rgba(5, 74, 82, 0.28)"),
    hover: cssToken("--ink", "#054a52"),
    hoverFill: cssToken("--hover-fill", "rgba(5, 74, 82, 0.07)"),
    selected: cssToken("--night-deep", "#032f34"),
    mercFill: cssToken("--merc-fill", "rgba(194, 97, 72, 0.5)"),
    mercStroke: cssToken("--accent", "#c26148"),
    mercMuteFill: cssToken("--merc-mute-fill", "rgba(194, 97, 72, 0.22)"),
    mercMuteStroke: cssToken("--merc-mute-stroke", "rgba(194, 97, 72, 0.62)"),
    mercHatch: cssToken("--merc-hatch", "rgba(194, 97, 72, 0.62)"),
    mercHatchMute: cssToken("--merc-hatch-mute", "rgba(194, 97, 72, 0.34)"),
    capital: cssToken("--accent-bright", "#e29578"),
    city: cssToken("--night-deep", "#032f34"),
    cityHalo: cssToken("--city-halo", "#edf6f9"),
    label: cssToken("--ink", "#054a52"),
    labelHalo: cssToken("--label-halo", "rgba(237, 246, 249, 0.9)"),
    graticule: cssToken("--graticule", "rgba(237, 246, 249, 0.35)"),
  };

  const state: AtlasState = {
    projections: {
      equalEarth: true,
      mercator: true,
    },
    center: defaultAtlasCenter(),
    layers: defaultAtlasLayers(),
    compareMode: defaultAtlasCompareMode(),
    proposal: defaultAtlasProposal(),
    morphT: 0,
    turnLon: 0,
    selected: null,
    about: false,
    lang: "en",
  };
  const bootUrl = parseAtlasUrl(location.search);
  state.center = bootUrl.center;
  state.layers = { ...bootUrl.layers };
  state.compareMode = bootUrl.compareMode;
  state.proposal = bootUrl.proposal;
  state.about = bootUrl.about;
  state.lang = bootUrl.lang ?? localeFromAtlasPath(location.pathname);
  if (state.lang !== currentAtlasLocale()) applyAtlasLocale(state.lang);
  persistAtlasLocale(state.lang);

  let applyingUrl = false;

  function hatchHome() {
    return state.proposal === "overlay" || (state.proposal === "morph" && state.morphT <= 0.001);
  }

  function overlayMode() {
    return hatchHome() && state.projections.mercator && state.compareMode !== "off";
  }

  function isAtlasProposalName(value: string | undefined): value is CompareProposal {
    return value === "overlay" || value === "morph" || value === "pair";
  }

  function syncSettingsChrome() {
    document.querySelectorAll<HTMLElement>("[data-center]").forEach((node) => {
      node.classList.toggle("is-active", Number(node.dataset.center) === state.center);
    });
    document.querySelectorAll<HTMLInputElement>("[data-layer]").forEach((input) => {
      const layer = input.dataset.layer;
      if (!isLayerName(layer)) return;
      input.checked = state.layers[layer];
    });
  }

  function atlasHrefForState() {
    const search = formatAtlasSearch(state);
    const query = search ? `?${search}` : "";
    const country = state.selected ? slugifyPlaceName(state.selected) : null;
    return `${formatAtlasPath(state.lang, country)}${query}${location.hash}`;
  }

  function applyDocumentTitle() {
    document.title = state.selected ? t("selectedTitle", { name: state.selected }) : t("metaTitle");
  }

  function siteOrigin() {
    const host = location.hostname;
    if (host === "localhost" || host === "127.0.0.1") return `${location.origin}/`;
    return (window.EQUAL_EARTH_SITE && window.EQUAL_EARTH_SITE.siteUrl) || "https://equalearthatlas.com/";
  }

  function syncHeadLinks() {
    const country = state.selected ? slugifyPlaceName(state.selected) : null;
    const path = formatAtlasPath(state.lang, country);
    const canonical = new URL(path, siteOrigin()).href;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute("href", canonical);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", canonical);
  }

  function syncLocation(mode: "push" | "replace") {
    if (applyingUrl) return;
    applyDocumentTitle();
    syncHeadLinks();
    const next = atlasHrefForState();
    if (`${location.pathname}${location.search}${location.hash}` === next) return;
    if (mode === "push") history.pushState(null, "", next);
    else history.replaceState(null, "", next);
  }

  syncSettingsChrome();

  function baseProjectionName(): ProjectionName {
    if (state.proposal === "morph" && state.morphT >= 0.92) return "mercator";
    return "equalEarth";
  }

  function projectionRotate(): [number, number] {
    return [-state.center + state.turnLon, 0];
  }

  let atlasReady = false;
  let atlasLoading = false;
  let atlas: {
    resize: () => void;
    dismissSelection: () => boolean;
    applyCompareMode: (mode: CompareMode) => void;
  } | null = null;

  const atlasView = requireElement("atlas-view");
  const about = requireElement<HTMLDialogElement>("about");

  function atlasHomeHref(): string {
    return new URL(formatAtlasPath(state.lang, null), siteOrigin()).href;
  }

  function refreshBrandHome() {
    const link = document.getElementById("brand-home");
    if (link instanceof HTMLAnchorElement) link.href = atlasHomeHref();
  }
  refreshBrandHome();

  function openAboutDialog() {
    if (about.open) return;
    about.showModal();
    const body = about.querySelector(".about-body");
    if (body instanceof HTMLElement) body.scrollTop = 0;
    focusOverlayControl(requireElement("about-close"));
  }

  function syncAboutDialog() {
    if (state.about) openAboutDialog();
    else if (about.open) about.close();
  }

  if (state.about) openAboutDialog();

  function isCompactView() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  /** On phones the comparison control shares one card with the legend, clear of the place card. */
  function dockCompareControls() {
    const home = requireElement(isCompactView() ? "legend-home" : "place-home");
    const controls = [requireElement("overlay-panel"), requireElement("morph-panel")];
    if (controls[0].parentElement === home) return;
    if (home.id === "legend-home") home.append(...controls);
    else home.prepend(...controls);
  }
  dockCompareControls();

  function inspectOnTap() {
    return isCompactView() || window.matchMedia("(hover: none)").matches;
  }

  function placePriority(place: Place) {
    if (place.capital && (place.rank <= 1 || place.pop > 5e6)) return 4;
    if (place.capital) return 3;
    if (place.pop > 5e6) return 2;
    if (place.rank <= 1) return 1;
    return 0;
  }

  function showCityDot(place: Place, k: number, compact: boolean) {
    if (!state.layers.cities) return false;
    if (compact) {
      if (k < 2.4) return false;
      if (k < 4.5) return Boolean(place.capital && (place.rank <= 1 || place.pop > 3e6));
      if (k < 6.5) return Boolean(place.capital || place.rank <= 2 || place.pop > 3e6);
      return true;
    }
    return (
      k >= 3.2 ||
      Boolean(place.capital) ||
      (k >= 1.5 && (place.rank <= 2 || place.pop > 3e6)) ||
      (k < 1.5 && Boolean(place.capital))
    );
  }

  function showPlaceLabel(place: Place, k: number, compact: boolean) {
    if (!state.layers.labels) return false;
    if (compact) {
      if (k < 6) return false;
      if (k < 9) return Boolean(place.capital && (place.rank <= 1 || place.pop > 2e6));
      return Boolean(place.capital || place.rank <= 1 || place.pop > 3e6);
    }
    return k > 2 && Boolean(place.capital || place.rank <= 1 || place.pop > 5e6);
  }

  function boxesOverlap(a: LabelBox, b: LabelBox) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function colorFor(name: string) {
    let hash = 0;
    for (let i = 0; i < name.length; i += 1) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return PALETTE[Math.abs(hash) % PALETTE.length];
  }

  function formatPop(n: number) {
    if (!n) return "";
    if (n >= 1e6) return t("popMillion", { n: (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) });
    if (n >= 1e3) return t("popThousand", { n: Math.round(n / 1e3) });
    return formatAtlasNumber(n);
  }

  function formatAreaKm2(area: number, { approx = false }: { approx?: boolean } = {}) {
    if (!Number.isFinite(area) || area <= 0) return "—";
    const rounded = Math.round(area);
    const text = `${formatAtlasNumber(rounded)}\u00a0km²`;
    return approx ? `~${text}` : text;
  }

  function formatFactor(n: number) {
    if (n >= 40) return String(Math.round(n));
    if (n >= 10) return n.toFixed(0);
    if (n >= 2) return n.toFixed(1);
    return n.toFixed(2);
  }

  function formatInflation(ratio: number | null | undefined) {
    if (ratio == null || !Number.isFinite(ratio) || ratio <= 0) return null;
    if (ratio > 1) return t("largerMercator", { n: formatFactor(ratio) });
    if (ratio < 1) return t("smallerMercator", { n: formatFactor(1 / ratio) });
    return "1.00×";
  }

  function sizeNote(ratio: number | null | undefined) {
    if (ratio == null || !Number.isFinite(ratio) || ratio <= 0) return null;
    const note =
      ratio > 1
        ? t("looksLarger", { n: formatFactor(ratio) })
        : ratio < 1
          ? t("looksSmaller", { n: formatFactor(1 / ratio) })
          : null;
    return note ? note.replace(/(\d(?:\.\d+)?)×/g, "$1\u2060×") : null;
  }

  function inflationMeasure(ratio: number | null | undefined) {
    if (ratio == null || !Number.isFinite(ratio) || ratio <= 0) return null;
    if (ratio > 1) return { label: t("largerMercatorLabel"), value: `${formatFactor(ratio)}×` };
    if (ratio < 1) return { label: t("smallerMercatorLabel"), value: `${formatFactor(1 / ratio)}×` };
    return { label: t("difference"), value: "1.00×" };
  }

  function track<K extends keyof AnalyticsEvents>(event: K, props: AnalyticsEvents[K]) {
    if (typeof window.goatcounter === "object" && typeof window.goatcounter.count === "function") {
      window.goatcounter.count({
        path: `event/${event}`,
        title: event,
        event: true,
      });
    }
    if (window.posthog && typeof window.posthog.capture === "function") {
      window.posthog.capture(event, props);
    }
  }

  const MERCATOR_MAX_LAT = 87;

  function mercatorWorld(): GeoJSON.Polygon {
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

  // Kept until the next refit: an open place card must not rescale the map in the middle of a drag or a switch.
  let fittedStage: { width: number; height: number; extent: [[number, number], [number, number]] } | null = null;

  function projectionExtent(width: number, height: number) {
    if (fittedStage?.width !== width || fittedStage.height !== height) {
      fittedStage = { width, height, extent: measureExtent(width, height) };
    }
    return fittedStage.extent;
  }

  function measureExtent(width: number, height: number): [[number, number], [number, number]] {
    const pad = 18;
    const extent: [[number, number], [number, number]] = [
      [pad, pad],
      [width - pad, height - pad],
    ];
    const view = atlasView.getBoundingClientRect();
    if (!view.width) return extent;
    const info = document.getElementById("place-info");
    if (!info || info.hidden) return extent;
    const box = info.getBoundingClientRect();
    const pinned = getComputedStyle(info).position === "fixed";
    if (!pinned && box.width > view.width * 0.55) {
      extent[0][1] = Math.max(pad, Math.round(box.bottom - view.top + 16));
    }
    return extent;
  }

  /** Fitted before it is turned: a turned world outline is cut at the date line and measures too narrow. */
  function fitMercator(extent: [[number, number], [number, number]]) {
    return d3.geoMercator().fitExtent(extent, mercatorWorld());
  }

  function makeProjection(name: ProjectionName, width: number, height: number) {
    const rotate = projectionRotate();
    const extent = projectionExtent(width, height);
    if (name === "mercator") {
      const projection = fitMercator(extent).rotate(rotate);
      pinExtentCenter(projection, extent);
      const extra = Math.max(width, height) * 2;
      projection.clipExtent([
        [extent[0][0] - extra, extent[0][1] - extra],
        [extent[1][0] + extra, extent[1][1] + extra],
      ]);
      return projection;
    }
    const projection = d3.geoEqualEarth().rotate(rotate).fitExtent(extent, { type: "Sphere" });
    pinExtentCenter(projection, extent);
    return projection;
  }

  const BLEND_MAX_LAT = (85 * Math.PI) / 180;

  function pinExtentCenter(projection: GeoProjection, extent: [[number, number], [number, number]]) {
    const xy = projection([state.center - state.turnLon, 0]);
    if (!xy || !Number.isFinite(xy[0]) || !Number.isFinite(xy[1])) return;
    const cx = (extent[0][0] + extent[1][0]) / 2;
    const cy = (extent[0][1] + extent[1][1]) / 2;
    const translate = projection.translate();
    projection.translate([translate[0] + cx - xy[0], translate[1] + cy - xy[1]]);
  }

  function blendRaw(t: number) {
    const project = (lambda: number, phi: number): [number, number] => {
      const mercPhi = Math.max(-BLEND_MAX_LAT, Math.min(BLEND_MAX_LAT, phi));
      const merc = d3.geoMercatorRaw(lambda, mercPhi);
      const equal = d3.geoEqualEarthRaw(lambda, phi);
      const u = 1 - t;
      return [u * equal[0] + t * merc[0], u * equal[1] + t * merc[1]];
    };
    // Needed to know which place is in the middle. y only depends on latitude and grows with it, x is proportional to longitude.
    const invert = (x: number, y: number): [number, number] => {
      let south = -Math.PI / 2;
      let north = Math.PI / 2;
      for (let i = 0; i < 40; i += 1) {
        const middle = (south + north) / 2;
        if (project(0, middle)[1] < y) south = middle;
        else north = middle;
      }
      return [x / project(1, south)[0], south];
    };
    return Object.assign(project, { invert });
  }

  function makeBlendProjection(t: number, width: number, height: number) {
    if (t <= 0.001) return makeProjection("equalEarth", width, height);
    if (t >= 0.999) return makeProjection("mercator", width, height);
    const extent = projectionExtent(width, height);
    const projection = d3.geoProjection(blendRaw(t)).rotate(projectionRotate());
    projection.fitExtent(extent, { type: "Sphere" });
    pinExtentCenter(projection, extent);
    return projection;
  }

  function makeActiveProjection(width: number, height: number) {
    if (state.proposal === "morph") return makeBlendProjection(state.morphT, width, height);
    return makeProjection("equalEarth", width, height);
  }

  function makeFittedProjection(name: ProjectionName, extent: [[number, number], [number, number]]) {
    const rotate = projectionRotate();
    if (name === "mercator") return fitMercator(extent).rotate(rotate);
    return d3.geoEqualEarth().rotate(rotate).fitExtent(extent, { type: "Sphere" });
  }

  const SHORTCUTS_STORAGE = "equal-earth-keys";
  let shortcutsOn = true;

  /** Single-key shortcuts get in the way of speech input, so they can be turned off (WCAG 2.1.4). */
  function setShortcuts(on: boolean) {
    shortcutsOn = on;
    document.documentElement.classList.toggle("keys-off", !on);
    const input = requireElement("search");
    if (on) input.setAttribute("aria-keyshortcuts", "/");
    else input.removeAttribute("aria-keyshortcuts");
    try {
      if (on) localStorage.removeItem(SHORTCUTS_STORAGE);
      else localStorage.setItem(SHORTCUTS_STORAGE, "off");
    } catch {
      // Storage is blocked: the choice lasts for this visit.
    }
  }

  try {
    if (localStorage.getItem(SHORTCUTS_STORAGE) === "off") setShortcuts(false);
  } catch {
    // Storage is blocked: shortcuts stay on.
  }

  function atlasCommands(): AtlasCommand[] {
    const types: [CompareProposal, AtlasCommand["label"], string][] = [
      ["overlay", (copy) => copy.compareOverlay, "stripes"],
      ["morph", (copy) => copy.compareMorph, "blend slider"],
      ["pair", (copy) => copy.comparePair, "side by side split"],
    ];
    const layers: [LayerName, AtlasCommand["label"], string][] = [
      ["cities", (copy) => copy.layerCities, "capitals"],
      ["labels", (copy) => copy.layerLabels, "names"],
      ["lakes", (copy) => copy.layerLakes, "water"],
      ["rivers", (copy) => copy.layerRivers, "water"],
      ["graticule", (copy) => copy.layerGraticule, "graticule"],
    ];
    const centers: [number, AtlasCommand["label"]][] = [
      [0, (copy) => copy.centerAfricaTitle],
      [-90, (copy) => copy.centerAmericasTitle],
      [150, (copy) => copy.centerPacificTitle],
    ];
    const commands: AtlasCommand[] = [
      ...types.map(([name, label, words]): AtlasCommand => ({
        control: `[data-proposal="${name}"]`,
        label,
        words,
        group: (copy) => copy.compareType,
        on: () => state.proposal === name,
      })),
      {
        control: "#mercator-toggle",
        label: (copy) => copy.mercatorAria,
        group: (copy) => copy.compareType,
        words: "stripes hide show",
        on: () => state.compareMode !== "off",
        available: () => state.proposal === "overlay",
      },
      ...layers.map(([name, label, words]): AtlasCommand => ({
        control: `[data-layer="${name}"]`,
        label,
        words,
        group: (copy) => copy.layers,
        on: () => state.layers[name],
      })),
      ...centers.map(([lon, label]): AtlasCommand => ({
        control: `[data-center="${lon}"]`,
        label,
        group: (copy) => copy.centerMap,
        on: () => state.center === lon,
      })),
      { control: '[data-zoom="home"]', label: (copy) => copy.resetView, words: "home world" },
      { control: "#about-open", label: (copy) => copy.about, words: "help info download sources" },
      ...ATLAS_LOCALE_ORDER.map((id): AtlasCommand => ({
        control: `[data-lang="${id}"]`,
        label: () => ATLAS_LOCALE_META[id].nativeName,
        group: (copy) => copy.language,
        words: id,
        on: () => state.lang === id,
      })),
      { control: "", label: (copy) => copy.commandKeys, words: "keyboard", on: () => shortcutsOn },
    ];
    return commands.filter((command) => command.available?.() ?? true);
  }

  /** Text as people type it: no accents, no capitals. Unlike é, ø has no accent to take off. */
  function foldText(text: string) {
    return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/ø/g, "o");
  }

  /** Every typed word starts a word of the command, in the page's language or in English. */
  function matchesCommand(command: AtlasCommand, query: string) {
    const text = [atlasMessages(), atlasMessages("en")]
      .map((copy) => `${command.label(copy)} ${command.group?.(copy) ?? ""}`)
      .concat(command.words ?? "")
      .join(" ");
    const folded = foldText(text);
    const words = folded.split(/[\s/]+/);
    return foldText(query)
      .split(/\s+/)
      .filter(Boolean)
      .every(
        (typed) =>
          // Chinese has no spaces between words.
          words.some((word) => word.startsWith(typed)) || (/[^\x20-\x7e]/.test(typed) && folded.includes(typed)),
      );
  }

  let quietSearchFocus = false;

  /** Puts the cursor back in the search field without opening its list. */
  function focusSearchQuietly() {
    quietSearchFocus = true;
    document.getElementById("search")?.focus();
    quietSearchFocus = false;
  }

  let searchReturn: HTMLElement | null = null;

  function openSearchFromKey() {
    const active = document.activeElement;
    searchReturn = active instanceof HTMLElement && active !== document.body ? active : requireElement("atlas-stage");
    if (isCompactView()) {
      openSearch();
      return;
    }
    closeSheets();
    const input = requireElement<HTMLInputElement>("search");
    input.focus();
    input.select();
  }

  function isTypingIn(target: EventTarget | null) {
    if (!(target instanceof HTMLElement)) return false;
    return target.isContentEditable || target.matches("textarea, select, input:not([type='range'], [type='checkbox'])");
  }

  async function initAtlas() {
    if (atlasReady) {
      atlas?.resize();
      return;
    }
    if (atlasLoading) return;
    atlasLoading = true;

    const countriesPreviewPromise = fetchJson<CountriesTopology>("/data/countries-preview.json");
    // Save-Data: the light map looks the same at world view, so the detailed coasts wait for the first zoom.
    const fetchDetail = () => fetchJson<CountriesTopology>("/data/countries-50m.json", "low");
    let detailFetch = navigator.connection?.saveData ? null : fetchDetail();
    detailFetch?.catch(() => {
      // loadDetail() deals with it, if the atlas gets that far.
    });

    const stage = requireElement("atlas-stage");
    const mapCanvas = requireElement<HTMLCanvasElement>("atlas-map");
    const overlayCanvas = requireElement<HTMLCanvasElement>("atlas-overlay");
    const tooltip = requireElement("tooltip");
    const info = requireElement("place-info");
    const searchInput = requireElement<HTMLInputElement>("search");
    const results = requireElement("search-results");
    const searchEmpty = requireElement("search-empty");
    let lastCity: Place | null = null;

    const status = document.getElementById("atlas-status");
    const setStatus = (message: string, isError = false) => {
      if (!status) return;
      status.replaceChildren();
      if (!message) {
        status.hidden = true;
        status.classList.remove("is-error");
        status.setAttribute("role", "status");
        return;
      }
      status.hidden = false;
      status.classList.toggle("is-error", isError);
      status.setAttribute("role", isError ? "alert" : "status");
      status.append(message);
      if (!isError) return;
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "status-refresh";
      retry.textContent = t("tryAgain");
      retry.addEventListener("click", () => {
        void initAtlas();
      });
      status.append(" ", retry);
    };

    const mapCtxMaybe = mapCanvas.getContext("2d", { alpha: false });
    const overCtxMaybe = overlayCanvas.getContext("2d");
    if (!mapCtxMaybe || !overCtxMaybe) {
      atlasLoading = false;
      setStatus(t("canvasFail"), true);
      return;
    }
    const mapCtx = mapCtxMaybe;
    const overCtx = overCtxMaybe;
    const hideCanvas = document.createElement("canvas");
    const hideCtxMaybe = hideCanvas.getContext("2d", { willReadFrequently: true });
    if (!hideCtxMaybe) {
      atlasLoading = false;
      setStatus(t("canvasFail"), true);
      return;
    }
    const hideCtx = hideCtxMaybe;

    setStatus(t("loading"));
    {
      const w = stage.clientWidth || atlasView.clientWidth;
      const h = stage.clientHeight || atlasView.clientHeight;
      if (w > 0 && h > 0) {
        const d = Math.min(window.devicePixelRatio || 1, 2);
        mapCanvas.width = Math.round(w * d);
        mapCanvas.height = Math.round(h * d);
        mapCanvas.style.width = `${w}px`;
        mapCanvas.style.height = `${h}px`;
        mapCtx.setTransform(d, 0, 0, d, 0, 0);
        mapCtx.fillStyle = MAP.ocean;
        mapCtx.fillRect(0, 0, w, h);
        const outline = d3.geoPath(makeProjection(baseProjectionName(), w, h))({ type: "Sphere" });
        if (outline) {
          const sphere = new Path2D(outline);
          mapCtx.fill(sphere);
          mapCtx.strokeStyle = MAP.sphere;
          mapCtx.lineWidth = 1;
          mapCtx.stroke(sphere);
        }
      }
    }

    let countriesTopo: CountriesTopology | undefined;
    try {
      countriesTopo = await countriesPreviewPromise;
    } catch {
      atlasLoading = false;
      setStatus(t("loadError"), true);
      return;
    }
    if (!countriesTopo || !countriesTopo.objects.countries) {
      atlasLoading = false;
      setStatus(t("loadError"), true);
      return;
    }
    atlasReady = true;
    setStatus("");

    let countries = topojson.feature(countriesTopo, countriesTopo.objects.countries) as CountryCollection;
    // The light preview map stands in for the full one while a drag redraws every frame.
    const draftCountries = countries;
    let detailRequested = false;
    let lakes: LakeFeature[] = [];
    let rivers: RiverFeature[] = [];
    let placeList: Place[] = [];
    let citySource: Place[] = [];
    const graticule = d3.geoGraticule10();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let projection: GeoProjection;
    let shapes: ShapeSet;
    let pairHalves: PairHalf[] = [];
    let baked: ZoomTransform = d3.zoomIdentity;
    let currentTransform: ZoomTransform = d3.zoomIdentity;
    /** The view that framed the selected country, until the map is moved. */
    let framedView: ZoomTransform | null = null;

    function worldView() {
      return (currentTransform.k || 1) <= 1.05;
    }

    function canTurnCanvas() {
      return worldView();
    }

    function sameView(a: ZoomTransform | null, b: ZoomTransform | null) {
      return Boolean(a && b && a.k === b.k && Math.abs(a.x - b.x) < 0.01 && Math.abs(a.y - b.y) < 0.01);
    }

    function turnBy(deltaLon: number) {
      state.turnLon += deltaLon;
      framedView = null;
      refreshShapes();
      requestPaint();
    }

    /** Equal Earth shows the whole globe at once; on the way to Mercator there is more map above and below. */
    function canTiltCanvas() {
      return canTurnCanvas() && state.proposal === "morph" && state.morphT > 0.001;
    }

    /** The transform that leaves the whole map in place, zoomed about its own middle. */
    function homeView(k: number) {
      const [x, y] = projection([state.center - state.turnLon, 0]) ?? [width / 2, height / 2];
      return d3.zoomIdentity.translate(x * (1 - k), y * (1 - k)).scale(k);
    }

    /** The transform that puts a place in the middle of the stage. */
    function viewOn(lonlat: [number, number], k: number) {
      const xy = projection(lonlat);
      return validPoint(xy)
        ? d3.zoomIdentity
            .translate(width / 2, height / 2)
            .scale(k)
            .translate(-xy[0], -xy[1])
        : null;
    }

    /** Moves the map up or down by `dy` pixels, never past its top or bottom edge. */
    function tiltedView(from: ZoomTransform, dy: number) {
      const home = homeView(from.k);
      const lon = state.center - state.turnLon;
      const top = projection([lon, 84]);
      const bottom = projection([lon, -84]);
      const limit = top && bottom ? ((bottom[1] - top[1]) / 2) * from.k : 0;
      const y = Math.max(-limit, Math.min(limit, from.y + dy - home.y));
      return d3.zoomIdentity.translate(from.x, home.y + y).scale(from.k);
    }

    /**
     * Keeps a view moved by hand on the map. The further out, the closer the map stays to the middle of the
     * stage, and with the whole world in view it sits right there: dragging turns the globe at that zoom, so
     * nothing else could bring it back. From 1.65x the stripes past the edge of the map can be reached too.
     */
    function keepOnMap(view: ZoomTransform) {
      const lon = state.center - state.turnLon;
      const origin = projection([lon, 0]);
      const side = projection([lon + 179.9, 0]);
      const top = projection([lon, 84]);
      if (state.proposal === "pair" || !origin || !side || !top) return view;
      const before = currentTransform;
      const [home, homeBefore] = [homeView(view.k), homeView(before.k)];
      const reach = (k: number) => 1.3 * k * Math.max(0, Math.min(1, (k - 1) / 0.65));
      const kept = (offset: number, offsetBefore: number, half: number) => {
        const limitBefore = reach(before.k) * half;
        // A country can be framed further out than this. From there the map eases back instead of jumping.
        const ease = limitBefore ? Math.max(1, Math.abs(offsetBefore) / limitBefore) : 1;
        const limit = reach(view.k) * half * ease;
        return Math.max(-limit, Math.min(limit, offset));
      };
      const x = home.x + kept(view.x - home.x, before.x - homeBefore.x, Math.abs(side[0] - origin[0]));
      // On the way to Mercator there is more map above and below, at any zoom.
      if (state.proposal === "morph" && state.morphT > 0.001) {
        return tiltedView(d3.zoomIdentity.translate(x, view.y).scale(view.k), 0);
      }
      const y = home.y + kept(view.y - home.y, before.y - homeBefore.y, Math.abs(origin[1] - top[1]));
      return d3.zoomIdentity.translate(x, y).scale(view.k);
    }

    let hoverName: string | null = null;
    let overlayFrame = 0;
    let pendingPointer: { vx: number; vy: number; sx: number; sy: number } | null = null;
    let hideGhosts: OverlayGhost[] = [];
    let hideGhostsKey = "";
    let hideMask: Uint8ClampedArray | null = null;
    let hideMaskW = 0;
    let hideMaskH = 0;
    let interacting = false;
    let paintFrame = 0;
    let sharpFrame = 0;
    let sharpTimer = 0;
    let mapDirty = false;

    // Any number of changes in one task cost one repaint, in the next frame.
    function requestPaint({ map = true }: { map?: boolean } = {}) {
      mapDirty ||= map;
      if (!paintFrame) paintFrame = requestAnimationFrame(paint);
    }

    /**
     * After a zoom, the picture already on screen shows first, enlarged, so the tap is answered at once.
     * The sharp map takes longer to draw and follows it.
     */
    function requestSharpMap() {
      cancelSharpMap();
      const { k, x, y } = currentTransform;
      if (k === baked.k && x === baked.x && y === baked.y) {
        requestPaint({ map: false });
        return;
      }
      sharpFrame = requestAnimationFrame(() => {
        sharpTimer = window.setTimeout(requestPaint);
      });
    }

    function cancelSharpMap() {
      cancelAnimationFrame(sharpFrame);
      clearTimeout(sharpTimer);
    }

    function paint() {
      cancelAnimationFrame(paintFrame);
      paintFrame = 0;
      if (mapDirty) {
        mapDirty = false;
        cancelSharpMap();
        bake(currentTransform);
      }
      drawOverlay();
    }

    const sizeIndex = new Map(
      Object.entries(window.ATLAS_SIZES ?? {}).map(([name, [trueKm2, ratio]]): [string, SizeStats] => [
        name,
        { trueKm2, ratio },
      ]),
    );

    const ZOOM_RANGE: [number, number] = [0.8, 28];

    /** How many times one turn of the wheel doubles the zoom. */
    function wheelDoublings(event: WheelEvent) {
      const unit = event.deltaMode === 1 ? 0.12 : event.deltaMode ? 1 : 0.006;
      return -event.deltaY * unit * (event.ctrlKey ? 8 : 1);
    }

    const zoom = d3
      .zoom<HTMLElement, unknown>()
      .scaleExtent(ZOOM_RANGE)
      .duration(0)
      .filter((event) => {
        // Pair shows two maps, so it has gestures of its own.
        if (state.proposal === "pair") return false;
        if (canTurnCanvas() && event.type !== "wheel") return false;
        return (!event.ctrlKey || event.type === "wheel") && !event.button;
      })
      .wheelDelta(wheelDoublings)
      .constrain(keepOnMap)
      .on("start", (event) => {
        if (!event.sourceEvent) return;
        interacting = true;
        stage.classList.add("is-zooming");
        requestPaint({ map: false });
      })
      .on("zoom", (event) => {
        currentTransform = event.transform;
        applyCss(event.transform);
      })
      .on("end", (event) => {
        currentTransform = event.transform;
        interacting = false;
        stage.classList.remove("is-zooming");
        // In Pair the two halves move on their own, so one enlarged picture would be wrong.
        if (state.proposal === "pair") requestPaint();
        else requestSharpMap();
        if (!worldView()) void loadDetail();
        syncMapCenterStatus();
        syncProposalChrome();
      });

    d3.select(stage).call(zoom);
    stage.addEventListener("focus", () => syncMapCenterStatus());
    stage.addEventListener("blur", () => {
      const status = document.getElementById("map-center-status");
      if (status) status.textContent = "";
    });

    stage.addEventListener("keydown", (event) => {
      if (!width || !height) return;
      const pan = 64;
      const k = currentTransform.k || 1;
      if (event.key.startsWith("Arrow") && state.proposal === "pair" && !worldView()) {
        event.preventDefault();
        const step = { ArrowLeft: [pan, 0], ArrowRight: [-pan, 0], ArrowUp: [0, pan], ArrowDown: [0, -pan] }[event.key];
        const from = pairHalves[1]?.middle;
        if (step && from) {
          movePair(1, pairPoint(1, from), [from[0] + step[0], from[1] + step[1]], k);
          d3.select(stage).call(zoom.transform, currentTransform);
        }
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (canTurnCanvas()) turnBy(12);
        else d3.select(stage).call(zoom.translateBy, pan / k, 0);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        if (canTurnCanvas()) turnBy(-12);
        else d3.select(stage).call(zoom.translateBy, -pan / k, 0);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (canTiltCanvas()) d3.select(stage).call(zoom.transform, tiltedView(currentTransform, pan));
        else if (!canTurnCanvas()) d3.select(stage).call(zoom.translateBy, 0, pan / k);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (canTiltCanvas()) d3.select(stage).call(zoom.transform, tiltedView(currentTransform, -pan));
        else if (!canTurnCanvas()) d3.select(stage).call(zoom.translateBy, 0, -pan / k);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const hit = countryInCenter();
        if (hit) selectCountry(hit.feature, true);
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        dismissSelection();
        stage.blur();
      }
      if (event.key.startsWith("Arrow") || event.key === "Enter") syncMapCenterStatus();
    });

    function applyCss(t: ZoomTransform) {
      const s = t.k / baked.k;
      const transform = `translate(${t.x - baked.x * s}px, ${t.y - baked.y * s}px) scale(${s})`;
      mapCanvas.style.transform = transform;
      overlayCanvas.style.transform = transform;
    }

    function sizeCanvases() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (mapCanvas.width !== w || mapCanvas.height !== h) {
        mapCanvas.width = w;
        mapCanvas.height = h;
        mapCanvas.style.width = `${width}px`;
        mapCanvas.style.height = `${height}px`;
      }
      if (overlayCanvas.width !== w || overlayCanvas.height !== h) {
        overlayCanvas.width = w;
        overlayCanvas.height = h;
        overlayCanvas.style.width = `${width}px`;
        overlayCanvas.style.height = `${height}px`;
        overlayCanvas.style.left = "0";
        overlayCanvas.style.top = "0";
      }
      mapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      overCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function validPoint(xy: [number, number] | null | undefined): xy is [number, number] {
      return Array.isArray(xy) && Number.isFinite(xy[0]) && Number.isFinite(xy[1]);
    }

    // How far a drawn outline may be from the real one on screen, in CSS pixels. Too little to see.
    const OUTLINE_ERROR_PX = 0.125;
    // Each level halves the error on the flat map: level 0 is for world view, the last one keeps every point.
    const EXACT_LEVEL = 5;
    // The stripes end in a line four times as thick as a border, which hides twice the error.
    const STRIPES_DETAIL = 0.5;
    // Canvas lets a thick line end in a spike ten times its width at a sharp corner. Coasts are full of those.
    const MITER_LIMIT = 2;

    /** The outline as a canvas path, made the first time a level of detail is drawn. */
    function outlinePath(outline: Outline, level = EXACT_LEVEL) {
      return (outline.paths[level] ??= tracePath(outline, level < EXACT_LEVEL ? OUTLINE_ERROR_PX / 2 ** level : 0));
    }

    /** A country's outline with the detail that shows when it is drawn `scale` times larger. */
    function outlineAt(item: CountryCacheItem, scale: number) {
      return outlinePath(item.outline, Math.max(0, Math.min(EXACT_LEVEL, Math.round(Math.log2(scale)))));
    }

    function tracePath({ xy, ends, closed }: Outline, error: number) {
      const path = new Path2D();
      let start = 0;
      for (const end of ends) {
        path.moveTo(xy[start], xy[start + 1]);
        const drawn = error ? traceThinned(path, xy, start, end, error) : traceAll(path, xy, start, end);
        if (closed && drawn) path.closePath();
        start = end;
      }
      return path;
    }

    function traceAll(path: Path2D, xy: Float32Array, start: number, end: number) {
      for (let i = start + 2; i < end; i += 2) path.lineTo(xy[i], xy[i + 1]);
      return true;
    }

    /**
     * Draws one ring or line with fewer points. A straight run goes on while one direction still
     * passes within `error` of every point since its start. False when all of it is smaller than that.
     */
    function traceThinned(path: Path2D, xy: Float32Array, start: number, end: number, error: number) {
      let fromX = xy[start],
        fromY = xy[start + 1];
      let lastX = fromX,
        lastY = fromY;
      let far = 0,
        heading = 0,
        low = 0,
        high = 0;
      let drawn = false;
      for (let i = start + 2; i < end; i += 2) {
        const x = xy[i],
          y = xy[i + 1];
        let reach = Math.hypot(x - fromX, y - fromY);
        let turn = far ? turnBetween(heading, Math.atan2(y - fromY, x - fromX)) : 0;
        // Coming back is a turn too, or the tip of a narrow cape would be lost.
        if (far && (reach < far - error || (reach > error && (turn < low || turn > high)))) {
          path.lineTo(lastX, lastY);
          drawn = true;
          fromX = lastX;
          fromY = lastY;
          reach = Math.hypot(x - fromX, y - fromY);
          far = 0;
        }
        if (reach > error) {
          const slack = Math.asin(error / reach);
          if (!far) {
            heading = Math.atan2(y - fromY, x - fromX);
            turn = 0;
            low = -slack;
            high = slack;
          }
          low = Math.max(low, turn - slack);
          high = Math.min(high, turn + slack);
          far = Math.max(far, reach);
        }
        lastX = x;
        lastY = y;
      }
      if (!drawn && !far) return false;
      path.lineTo(lastX, lastY);
      return true;
    }

    function turnBetween(from: number, to: number) {
      const turn = to - from;
      return turn > Math.PI ? turn - 2 * Math.PI : turn < -Math.PI ? turn + 2 * Math.PI : turn;
    }

    /**
     * Returns a function that projects one shape and collects its outline, bounds and
     * centroid in the same pass. d3's `bounds()` and `centroid()` would each project it again.
     */
    function shapeTracer(target: GeoProjection) {
      let xy: number[] = [];
      let ends: number[] = [];
      let closed = false;
      let minX = 0,
        minY = 0,
        maxX = 0,
        maxY = 0;
      let startX = 0,
        startY = 0,
        lastX = 0,
        lastY = 0;
      let sumX = 0,
        sumY = 0,
        sumArea = 0;
      const addPoint = (x: number, y: number) => {
        xy.push(x, y);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        lastX = x;
        lastY = y;
      };
      const addEdge = (x: number, y: number) => {
        const cross = lastY * x - lastX * y;
        sumX += cross * (lastX + x);
        sumY += cross * (lastY + y);
        sumArea += cross * 3;
      };
      const draw = d3.geoPath(target, {
        beginPath() {},
        moveTo(x, y) {
          if (xy.length) ends.push(xy.length);
          startX = x;
          startY = y;
          addPoint(x, y);
        },
        lineTo(x, y) {
          addEdge(x, y);
          addPoint(x, y);
        },
        closePath() {
          closed = true;
          addEdge(startX, startY);
        },
        // Only for points, which the map draws itself.
        arc() {},
      });
      return (object: D3GeoObject): ShapeTrace | null => {
        xy = [];
        ends = [];
        closed = false;
        minX = minY = Infinity;
        maxX = maxY = -Infinity;
        sumX = sumY = sumArea = 0;
        draw(object);
        if (!xy.length) return null;
        ends.push(xy.length);
        return {
          outline: { xy: new Float32Array(xy), ends, closed, paths: [] },
          bounds: [
            [minX, minY],
            [maxX, maxY],
          ],
          centroid: sumArea ? [sumX / sumArea, sumY / sumArea] : [(minX + maxX) / 2, (minY + maxY) / 2],
        };
      };
    }

    type ShapeSide = Pick<ShapeTrace, "bounds" | "centroid">;

    /** Box, middle and area of the rings left of `middle`, or of those right of it. */
    function measureSide({ xy, ends }: Outline, middle: number, left: boolean): ShapeSide & { area: number } {
      let [minX, minY, maxX, maxY] = [Infinity, Infinity, -Infinity, -Infinity];
      let [sumX, sumY, sumArea, start] = [0, 0, 0, 0];
      for (const end of ends) {
        let [lastX, lastY] = [xy[end - 2], xy[end - 1]];
        for (let i = start; i < end && xy[start] < middle === left; i += 2) {
          const [x, y] = [xy[i], xy[i + 1]];
          const cross = lastY * x - lastX * y;
          sumX += cross * (lastX + x);
          sumY += cross * (lastY + y);
          sumArea += cross * 3;
          [minX, minY] = [Math.min(minX, x), Math.min(minY, y)];
          [maxX, maxY] = [Math.max(maxX, x), Math.max(maxY, y)];
          [lastX, lastY] = [x, y];
        }
        start = end;
      }
      return {
        bounds: [
          [minX, minY],
          [maxX, maxY],
        ],
        centroid: sumArea ? [sumX / sumArea, sumY / sumArea] : [(minX + maxX) / 2, (minY + maxY) / 2],
        area: Math.abs(sumArea),
      };
    }

    /**
     * The edge of the map runs through some countries, such as Russia, and their two sides show at opposite
     * ends of the map. Returns the box and middle of the larger side: a box around both is as wide as the
     * world, and their shared middle is far from either. Other countries keep their own box and middle.
     */
    function mainSide(shape: ShapeTrace, target: GeoProjection): ShapeSide {
      const lon = -target.rotate()[0];
      const middle = target([lon, 0])?.[0];
      const { xy } = shape.outline;
      if (middle === undefined || shape.bounds[0][0] >= middle || shape.bounds[1][0] <= middle) return shape;
      // The points nearest to the middle of the map, on either side of it.
      let [west, east] = [-1, -1];
      for (let i = 0; i < xy.length; i += 2) {
        if (xy[i] < middle) west = west < 0 || xy[i] > xy[west] ? i : west;
        else east = east < 0 || xy[i] < xy[east] ? i : east;
      }
      const fromMiddle = (i: number) => {
        const turn = Math.abs((target.invert?.([xy[i], xy[i + 1]])?.[0] ?? lon) - lon) % 360;
        return Math.min(turn, 360 - turn);
      };
      // No country is wider than half the globe but Antarctica, and that one crosses the middle too.
      if (fromMiddle(west) + fromMiddle(east) <= 180) return shape;
      const [left, right] = [true, false].map((side) => measureSide(shape.outline, middle, side));
      return left.area > right.area ? left : right;
    }

    /** One path for a shape that is always drawn with every point. */
    function wholePath(shape: ShapeTrace | null) {
      return shape && outlinePath(shape.outline);
    }

    const SHAPE_SETS_KEPT = 3;
    const shapeSets = new Map<string, ShapeSet>();

    /** Projects the countries one by one, so the work can be split up, or finished in one go. */
    function* shapeBuilder(target: GeoProjection, kind: ShapeKind, draft: boolean): ShapeBuild {
      target.precision(draft ? 2.4 : 0.7);
      const trace = shapeTracer(target);
      const items: CountryCacheItem[] = [];
      const byName = new Map<string, CountryCacheItem>();
      for (const feature of (draft ? draftCountries : countries).features) {
        const shape = trace(feature);
        if (!shape) continue;
        const name = feature.properties.name;
        const { bounds: mainBounds, centroid } = mainSide(shape, target);
        const item = {
          feature,
          name,
          color: colorFor(name),
          apparent: scaleForName(name),
          ...shape,
          mainBounds,
          centroid,
        };
        items.push(item);
        byName.set(name, item);
        // World view comes first, so its outline is ready before the paint.
        outlinePath(shape.outline, 0);
        yield;
      }
      const ghosts = items.flatMap((item) => ghostHideData(item) ?? []).sort((a, b) => b.scale - a.scale);
      return {
        projection: target,
        draft,
        outlined: kind === "globe",
        outline: wholePath(trace(kind === "globe" ? { type: "Sphere" } : mercatorWorld())),
        items,
        byName,
        ghosts,
      };
    }

    function finishBuild(build: ShapeBuild) {
      let step = build.next();
      while (!step.done) step = build.next();
      return step.value;
    }

    // Projections being prepared in the background, by the same key as `shapeSets`.
    const building = new Map<string, ShapeBuild>();
    const SLICE_MS = 12;

    function shapeKey(target: GeoProjection, kind: ShapeKind) {
      return [
        kind,
        kind === "globe" && state.proposal === "morph" ? state.morphT : 0,
        ...target.rotate(),
        target.scale().toFixed(4),
        ...target.translate().map((n) => n.toFixed(3)),
      ].join(" ");
    }

    function keepShapes(key: string, set: ShapeSet) {
      shapeSets.delete(key);
      shapeSets.set(key, set);
      for (const oldest of shapeSets.keys()) {
        if (shapeSets.size <= SHAPE_SETS_KEPT) break;
        shapeSets.delete(oldest);
      }
    }

    /**
     * Projects the countries a few at a time, so taps and drags get through meanwhile.
     * If the map needs them sooner, `shapesFor()` takes over and finishes the rest at once.
     */
    async function prepareShapes(target: GeoProjection, kind: ShapeKind) {
      const key = shapeKey(target, kind);
      if (shapeSets.has(key) || building.has(key)) return;
      const build = shapeBuilder(target, kind, false);
      building.set(key, build);
      let sliceStart = performance.now();
      let step = build.next();
      while (!step.done) {
        if (performance.now() - sliceStart > SLICE_MS) {
          await new Promise((resume) => setTimeout(resume));
          if (building.get(key) !== build) return;
          sliceStart = performance.now();
        }
        step = build.next();
      }
      building.delete(key);
      keepShapes(key, step.value);
    }

    /** Projecting the countries is the expensive step, so a projection seen before is reused. */
    function shapesFor(target: GeoProjection, kind: ShapeKind, draft = false): ShapeSet {
      if (draft) return finishBuild(shapeBuilder(target, kind, true));
      const key = shapeKey(target, kind);
      const set = shapeSets.get(key) ?? finishBuild(building.get(key) ?? shapeBuilder(target, kind, false));
      building.delete(key);
      keepShapes(key, set);
      return set;
    }

    function activeKind(): ShapeKind {
      return state.proposal === "morph" && state.morphT >= 0.999 ? "mercator" : "globe";
    }

    function refreshShapes({ draft = false }: { draft?: boolean } = {}) {
      // The map is on the move: what was being prepared is for the place it came from.
      if (draft) building.clear();
      projection = makeActiveProjection(width, height);
      shapes = shapesFor(projection, activeKind(), draft);
      hideGhostsKey = "";
      pairHalves = state.proposal === "pair" ? makePairHalves(draft) : [];
    }

    // Grid, water and city positions are projected the first time a visible layer needs them.
    function graticuleOf(set: ShapeSet) {
      if (set.graticule === undefined) set.graticule = wholePath(shapeTracer(set.projection)(graticule));
      return set.graticule;
    }

    function lakesOf(set: ShapeSet) {
      if (set.draft) return null;
      if (set.lakes === undefined) {
        set.lakes = wholePath(shapeTracer(set.projection)({ type: "FeatureCollection", features: lakes }));
      }
      return set.lakes;
    }

    function riversOf(set: ShapeSet) {
      if (set.draft) return [];
      if (!set.rivers) {
        const trace = shapeTracer(set.projection);
        set.rivers = rivers.flatMap((feature) => {
          const path2d = wholePath(trace(feature));
          return path2d ? [{ rank: feature.properties.scalerank, path2d }] : [];
        });
      }
      return set.rivers;
    }

    function placesOf(set: ShapeSet) {
      set.places ??= citySource.flatMap((place) => {
        const xy = set.projection([place.lon, place.lat]);
        return xy ? [{ place, xy }] : [];
      });
      return set.places;
    }

    function scaleForName(name: string) {
      const stats = sizeIndex.get(name);
      if (stats?.ratio == null || stats.ratio <= 0) return 0;
      const scale = Math.sqrt(stats.ratio);
      return name === "Antarctica" ? Math.min(scale, 4) : scale;
    }

    function mercatorFactor(name: string) {
      const ratio = sizeIndex.get(name)?.ratio;
      if (ratio == null || ratio <= 0) return 1;
      return ratio >= 1 ? ratio : 1 / ratio;
    }

    function itemCentroid(item: CountryCacheItem) {
      if (validPoint(item.centroid)) return item.centroid;
      const b = item.bounds;
      const mid: [number, number] = [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2];
      return validPoint(mid) ? mid : null;
    }

    function pointInPath2d(path2d: Path2D, xy: [number, number]) {
      return mapCtx.isPointInPath(path2d, xy[0] * dpr, xy[1] * dpr, "evenodd");
    }

    function ghostHideData(item: CountryCacheItem): OverlayGhost | null {
      const scale = item.apparent;
      const centroid = itemCentroid(item);
      if (!scale || !validPoint(centroid)) return null;
      const [[x0, y0], [x1, y1]] = item.bounds;
      const sx0 = centroid[0] + (x0 - centroid[0]) * scale;
      const sy0 = centroid[1] + (y0 - centroid[1]) * scale;
      const sx1 = centroid[0] + (x1 - centroid[0]) * scale;
      const sy1 = centroid[1] + (y1 - centroid[1]) * scale;
      return {
        item,
        scale,
        centroid,
        x0: Math.min(sx0, sx1),
        y0: Math.min(sy0, sy1),
        x1: Math.max(sx0, sx1),
        y1: Math.max(sy0, sy1),
      };
    }

    function overlayFocusItems(set: ShapeSet = shapes) {
      const items: CountryCacheItem[] = [];
      const seen = new Set<string>();
      for (const name of [state.selected, hoverName]) {
        if (!name || seen.has(name)) continue;
        seen.add(name);
        const item = set.byName.get(name);
        if (item) items.push(item);
      }
      return items;
    }

    function activeGhosts() {
      if (!overlayMode() || !state.layers.countries) return [];
      if (state.compareMode === "always") return shapes.ghosts;
      return overlayFocusItems().flatMap((item) => ghostHideData(item) ?? []);
    }

    function rebuildHideMask(ghosts: OverlayGhost[]) {
      const w = Math.max(1, width | 0);
      const h = Math.max(1, height | 0);
      if (hideCanvas.width !== w || hideCanvas.height !== h) {
        hideCanvas.width = w;
        hideCanvas.height = h;
      }
      hideCtx.setTransform(1, 0, 0, 1, 0, 0);
      hideCtx.clearRect(0, 0, w, h);
      hideCtx.fillStyle = "#fff";
      for (const ghost of ghosts) {
        hideCtx.save();
        hideCtx.translate(ghost.centroid[0], ghost.centroid[1]);
        hideCtx.scale(ghost.scale, ghost.scale);
        hideCtx.translate(-ghost.centroid[0], -ghost.centroid[1]);
        hideCtx.fill(outlineAt(ghost.item, ghost.scale));
        hideCtx.restore();
      }
      hideCtx.globalCompositeOperation = "destination-out";
      for (const ghost of ghosts) hideCtx.fill(outlineAt(ghost.item, 1));
      hideCtx.globalCompositeOperation = "source-over";
      hideMask = hideCtx.getImageData(0, 0, w, h).data;
      hideMaskW = w;
      hideMaskH = h;
    }

    function currentHideGhosts() {
      const key =
        overlayMode() && state.layers.countries
          ? state.compareMode === "always"
            ? "always"
            : `h:${hoverName || ""}:${state.selected || ""}`
          : "";
      if (key === hideGhostsKey) return hideGhosts;
      hideGhostsKey = key;
      hideGhosts = key ? activeGhosts() : [];
      if (hideGhosts.length > 2) rebuildHideMask(hideGhosts);
      else hideMask = null;
      return hideGhosts;
    }

    function hiddenBySizeOverlay(xy: [number, number] | null | undefined) {
      if (!validPoint(xy)) return false;
      const ghosts = currentHideGhosts();
      if (!ghosts.length) return false;
      if (hideMask) {
        const x = xy[0] | 0;
        const y = xy[1] | 0;
        if (x < 0 || y < 0 || x >= hideMaskW || y >= hideMaskH) return false;
        return hideMask[(y * hideMaskW + x) * 4 + 3] !== 0;
      }
      for (const ghost of ghosts) {
        if (xy[0] < ghost.x0 || xy[0] > ghost.x1 || xy[1] < ghost.y0 || xy[1] > ghost.y1) continue;
        const local: [number, number] = [
          ghost.centroid[0] + (xy[0] - ghost.centroid[0]) / ghost.scale,
          ghost.centroid[1] + (xy[1] - ghost.centroid[1]) / ghost.scale,
        ];
        const path2d = outlinePath(ghost.item.outline);
        if (pointInPath2d(path2d, local) && !pointInPath2d(path2d, xy)) return true;
      }
      return false;
    }

    /** `detail` is the zoom that decides which rivers show; `zoomK` only keeps lines the same width. */
    function drawWater(
      ctx: CanvasRenderingContext2D,
      set: ShapeSet,
      zoomK: number,
      { detail = zoomK, clipPath = null }: { detail?: number; clipPath?: Path2D | null } = {},
    ) {
      if (!state.layers.lakes && !state.layers.rivers) return;
      ctx.save();
      if (clipPath) ctx.clip(clipPath, "evenodd");
      const lakePath = state.layers.lakes ? lakesOf(set) : null;
      if (lakePath) {
        ctx.fillStyle = MAP.lake;
        ctx.fill(lakePath);
      }
      if (state.layers.rivers) {
        ctx.strokeStyle = MAP.river;
        ctx.lineCap = "round";
        for (const river of riversOf(set)) {
          if ((detail < 1.8 && river.rank > 3) || river.rank > 6) continue;
          ctx.lineWidth = (river.rank <= 2 ? 1.15 : 0.65) / zoomK;
          ctx.stroke(river.path2d);
        }
      }
      ctx.restore();
    }

    function withApparentTransform(
      ctx: CanvasRenderingContext2D,
      item: CountryCacheItem,
      fn: (apparent: number) => void,
      { clipPath = null }: { clipPath?: Path2D | null } = {},
    ) {
      const apparent = item.apparent;
      const centroid = itemCentroid(item);
      if (!apparent || !validPoint(centroid)) return 0;
      ctx.save();
      if (clipPath) ctx.clip(clipPath, "evenodd");
      ctx.translate(centroid[0], centroid[1]);
      ctx.scale(apparent, apparent);
      ctx.translate(-centroid[0], -centroid[1]);
      fn(apparent);
      ctx.restore();
      return apparent;
    }

    function withOverlayDim(ctx: CanvasRenderingContext2D, dimmed: boolean, fn: () => void) {
      if (!dimmed) {
        fn();
        return;
      }
      ctx.save();
      ctx.globalAlpha *= OVERLAY_DIM_ALPHA;
      fn();
      ctx.restore();
    }

    function strokeApparent(
      ctx: CanvasRenderingContext2D,
      item: CountryCacheItem,
      zoomK: number,
      { muted = false }: { muted?: boolean } = {},
    ) {
      return (
        withApparentTransform(ctx, item, (apparent) => {
          ctx.strokeStyle = muted ? MAP.mercMuteStroke : MAP.mercStroke;
          ctx.lineWidth = (muted ? 1.6 : 2.4) / (zoomK * apparent);
          ctx.miterLimit = MITER_LIMIT;
          ctx.stroke(outlineAt(item, zoomK * apparent * STRIPES_DETAIL));
        }) > 0
      );
    }

    const mercHatchByCtx = new WeakMap<CanvasRenderingContext2D, { full: CanvasPattern; mute: CanvasPattern }>();

    function makeMercHatch(ctx: CanvasRenderingContext2D, muted: boolean) {
      const size = 12;
      const tile = document.createElement("canvas");
      tile.width = size;
      tile.height = size;
      const ink = tile.getContext("2d");
      if (!ink) return null;
      ink.strokeStyle = muted ? MAP.mercHatchMute : MAP.mercHatch;
      ink.lineWidth = muted ? 1.0 : 1.35;
      ink.lineCap = "square";
      ink.beginPath();
      ink.moveTo(-1, size - 1);
      ink.lineTo(1, size + 1);
      ink.moveTo(0, size);
      ink.lineTo(size, 0);
      ink.moveTo(size - 1, -1);
      ink.lineTo(size + 1, 1);
      ink.stroke();
      return ctx.createPattern(tile, "repeat");
    }

    function mercHatchFill(ctx: CanvasRenderingContext2D, muted: boolean) {
      let pair = mercHatchByCtx.get(ctx);
      if (!pair) {
        const full = makeMercHatch(ctx, false);
        const mute = makeMercHatch(ctx, true);
        if (!full || !mute) return muted ? MAP.mercMuteFill : MAP.mercFill;
        pair = { full, mute };
        mercHatchByCtx.set(ctx, pair);
      }
      return muted ? pair.mute : pair.full;
    }

    function apparentMatrix(item: CountryCacheItem) {
      const centroid = itemCentroid(item);
      if (!item.apparent || !validPoint(centroid)) return null;
      return new DOMMatrix()
        .translate(centroid[0], centroid[1])
        .scale(item.apparent, item.apparent)
        .translate(-centroid[0], -centroid[1]);
    }

    function applyMercHatch(ctx: CanvasRenderingContext2D, muted: boolean, zoomK: number, apparent: number) {
      const fill = mercHatchFill(ctx, muted);
      if (typeof fill !== "string") {
        const scale = 1 / Math.max(0.4, zoomK * Math.max(apparent, 1));
        fill.setTransform(new DOMMatrix().scale(scale, scale));
      }
      ctx.fillStyle = fill;
    }

    function drawApparentFill(
      ctx: CanvasRenderingContext2D,
      item: CountryCacheItem,
      zoomK: number,
      { muted = false }: { muted?: boolean } = {},
    ) {
      const apparent = item.apparent;
      const matrix = apparentMatrix(item);
      if (!apparent || !matrix) return false;
      ctx.save();
      applyMercHatch(ctx, muted, zoomK, apparent);
      if (apparent > 1) {
        const outline = outlineAt(item, zoomK * apparent * STRIPES_DETAIL);
        const ring = new Path2D();
        ring.addPath(outline, matrix);
        ring.addPath(outline);
        ctx.fill(ring, "evenodd");
        ctx.restore();
        return true;
      }
      ctx.restore();
      return (
        withApparentTransform(ctx, item, () => {
          applyMercHatch(ctx, muted, zoomK, apparent);
          ctx.fill(outlineAt(item, zoomK * apparent * STRIPES_DETAIL));
        }) > 0
      );
    }

    /** Where the two maps of Pair go: side by side, or one above the other on a phone. */
    function pairAreas() {
      const stacked = width < 720;
      const top = 12;
      const gap = 10;
      const title = stacked ? 20 : 28;
      const split = stacked ? top + (height - top) / 2 : width / 2;
      const mercatorArea: [[number, number], [number, number]] = stacked
        ? [
            [12, top + title],
            [width - 12, split - gap],
          ]
        : [
            [12, top + title],
            [split - gap, height - 12],
          ];
      const equalEarthArea: [[number, number], [number, number]] = stacked
        ? [
            [12, split + gap + title],
            [width - 12, height - 12],
          ]
        : [
            [split + gap, top + title],
            [width - 12, height - 12],
          ];
      return { stacked, split, mercatorArea, equalEarthArea };
    }

    /** Projects Pair's Mercator map while its menu is open, so choosing Pair is quick. */
    function preparePair() {
      if (state.proposal === "pair") return;
      void prepareShapes(makeFittedProjection("mercator", pairAreas().mercatorArea), "mercator");
    }

    function makePairHalves(draft: boolean): PairHalf[] {
      const { stacked, split, mercatorArea, equalEarthArea } = pairAreas();
      stage.classList.toggle("is-stacked", stacked);
      const middle = ([[x0, y0], [x1, y1]]: [[number, number], [number, number]]): [number, number] => [
        (x0 + x1) / 2,
        (y0 + y1) / 2,
      ];
      return [
        {
          shapes: shapesFor(makeFittedProjection("mercator", mercatorArea), "mercator", draft),
          scale: 1,
          middle: middle(mercatorArea),
          frame: stacked ? [0, 0, width, split] : [0, 0, split, height],
        },
        {
          // The same Equal Earth shapes as the full map, drawn smaller.
          shapes,
          scale: makeFittedProjection("equalEarth", equalEarthArea).scale() / projection.scale(),
          middle: middle(equalEarthArea),
          frame: stacked ? [0, split, width, height - split] : [split, 0, width - split, height],
        },
      ];
    }

    /**
     * The place at a point of a flat map, or the nearest one when the point is off the map.
     * `reach` limits how far from the middle of the map it can be: 0 is the middle, 1 the edge.
     */
    function placeNear(target: GeoProjection, [x, y]: [number, number], reach = 1): [number, number] {
      const lon = state.center - state.turnLon;
      const home: [number, number] = [lon, 0];
      const origin = target(home);
      const north = target([lon, 82]);
      if (!origin || !north || !target.invert) return home;
      const halfHeight = (origin[1] - north[1]) * reach;
      const atY = Math.max(origin[1] - halfHeight, Math.min(origin[1] + halfHeight, y));
      const lat = target.invert([origin[0], atY])?.[1] ?? 0;
      const halfWidth = Math.abs((target([lon + 179.9, lat]) ?? origin)[0] - origin[0]) * reach;
      const atX = Math.max(origin[0] - halfWidth, Math.min(origin[0] + halfWidth, x));
      return target.invert([atX, atY]) ?? home;
    }

    /** Pair has no view of its own: both halves show the place and the zoom of the full map. */
    function pairViews() {
      const place: [number, number] = worldView()
        ? [state.center - state.turnLon, 0]
        : placeNear(projection, currentTransform.invert([width / 2, height / 2]));
      return pairHalves.flatMap((half) => {
        const xy = half.shapes.projection(place);
        if (!validPoint(xy)) return [];
        const view = d3.zoomIdentity
          .translate(...half.middle)
          .scale(half.scale * currentTransform.k)
          .translate(-xy[0], -xy[1]);
        return [{ half, view }];
      });
    }

    /** A point of the stage on the flat map of one half. */
    function pairPoint(side: number, at: [number, number]): [number, number] {
      return pairViews()[side]?.view.invert(at) ?? [0, 0];
    }

    /** Zooms to `k` with `point` of one half's flat map at `at` on the stage. The other half follows. */
    function movePair(side: number, point: [number, number], at: [number, number], k: number) {
      const half = pairHalves[side];
      if (!half) return;
      const size = half.scale * k;
      const middle: [number, number] = [
        point[0] + (half.middle[0] - at[0]) / size,
        point[1] + (half.middle[1] - at[1]) / size,
      ];
      // Zooming out eases to the whole map, which always sits in the middle.
      const reach = Math.max(0, Math.min(1, (k - 1.05) / 0.6));
      currentTransform = (reach && viewOn(placeNear(half.shapes.projection, middle, reach), k)) || homeView(k);
    }

    function inPairHalves(ctx: CanvasRenderingContext2D, draw: (half: PairHalf, view: ZoomTransform) => void) {
      for (const { half, view } of pairViews()) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(...half.frame);
        ctx.clip();
        ctx.translate(view.x, view.y);
        ctx.scale(view.k, view.k);
        draw(half, view);
        ctx.restore();
      }
    }

    /** The part of a flat map that shows in `frame`, with room for the borders. */
    function visiblePart(view: ZoomTransform, [x, y, w, h]: PairHalf["frame"]): ShapeTrace["bounds"] {
      return [view.invert([x - 2, y - 2]), view.invert([x + w + 2, y + h + 2])];
    }

    function paintShapes(ctx: CanvasRenderingContext2D, set: ShapeSet, view: ZoomTransform, frame: PairHalf["frame"]) {
      const zoomK = view.k;
      if (set.outline) {
        ctx.fillStyle = MAP.ocean;
        ctx.fill(set.outline);
        if (set.outlined) {
          ctx.strokeStyle = MAP.sphere;
          ctx.lineWidth = 1 / zoomK;
          ctx.stroke(set.outline);
        }
      }
      const grid = state.layers.graticule ? graticuleOf(set) : null;
      if (grid) {
        ctx.strokeStyle = MAP.graticule;
        ctx.lineWidth = 0.7 / zoomK;
        ctx.stroke(grid);
      }
      if (!state.layers.countries) return;
      ctx.strokeStyle = MAP.countryStroke;
      ctx.lineWidth = 0.6 / zoomK;
      const [[left, top], [right, bottom]] = visiblePart(view, frame);
      for (const item of set.items) {
        const [[x0, y0], [x1, y1]] = item.bounds;
        if (x1 < left || y1 < top || x0 > right || y0 > bottom) continue;
        const outline = outlineAt(item, zoomK);
        ctx.fillStyle = item.color;
        ctx.fill(outline);
        ctx.stroke(outline);
      }
    }

    function paintPair() {
      inPairHalves(mapCtx, (half, view) => {
        paintShapes(mapCtx, half.shapes, view, half.frame);
        drawWater(mapCtx, half.shapes, view.k, { detail: currentTransform.k });
      });
      drawPairDivider();
    }

    function drawPairDivider() {
      const [, equalEarth] = pairHalves;
      if (!equalEarth) return;
      const [x, y, w, h] = equalEarth.frame;
      mapCtx.fillStyle = MAP.cityHalo;
      if (x) mapCtx.fillRect(x - 1, y, 2, h);
      else mapCtx.fillRect(x, y - 1, w, 2);
    }

    function bake(t: ZoomTransform) {
      baked = t;
      mapCanvas.style.transform = "none";
      overlayCanvas.style.transform = "none";
      mapCtx.fillStyle = MAP.ocean;
      mapCtx.fillRect(0, 0, width, height);
      if (state.proposal === "pair") {
        paintPair();
        return;
      }
      mapCtx.save();
      mapCtx.translate(t.x, t.y);
      mapCtx.scale(t.k, t.k);
      paintShapes(mapCtx, shapes, t, [0, 0, width, height]);
      drawWater(mapCtx, shapes, t.k);
      mapCtx.restore();
    }

    function scheduleOverlay() {
      if (overlayFrame) return;
      overlayFrame = requestAnimationFrame(() => {
        overlayFrame = 0;
        const pending = pendingPointer;
        pendingPointer = null;
        if (pending) applyPointer(pending.vx, pending.vy, pending.sx, pending.sy);
        else drawOverlay();
      });
    }

    function applyPointer(vx: number, vy: number, sx: number, sy: number) {
      const city = cityAt(sx, sy);
      if (city) {
        if (hoverName !== null) {
          hoverName = null;
          drawOverlay();
        }
        showTip(vx, vy, `${city.name}${city.country ? ` · ${city.country}` : ""}`);
        stage.style.cursor = "pointer";
        return;
      }
      const hit = countryHitAt(sx, sy);
      const next = hit ? hit.name : null;
      if (next !== hoverName) {
        hoverName = next;
        drawOverlay();
      }
      if (hit) {
        const stats = sizeIndex.get(hit.name);
        const inflation = overlayMode() || state.projections.mercator ? formatInflation(stats?.ratio) : null;
        const tip = inflation ? `${hit.name} · ${inflation}` : hit.name;
        showTip(vx, vy, tip);
        stage.style.cursor = "pointer";
      } else {
        hideTip();
        stage.style.cursor = "grab";
      }
    }

    /** One country's Mercator-size stripes: muted when another country has the focus, dimmed too when one is selected. */
    function drawGhost(
      ctx: CanvasRenderingContext2D,
      item: CountryCacheItem,
      zoomK: number,
      { muted, dimmed }: { muted: boolean; dimmed: boolean },
    ) {
      withOverlayDim(ctx, dimmed, () => {
        drawApparentFill(ctx, item, zoomK, { muted });
        strokeApparent(ctx, item, zoomK, { muted });
      });
    }

    const ghostLayers = new Map<string, GhostLayer>();

    /** All the stripes as one picture, so that hovering copies it instead of drawing 241 countries. */
    function ghostLayer(t: ZoomTransform) {
      const look = state.selected ? "dimmed" : hoverName ? "muted" : "plain";
      const slot = look === "plain" ? "plain" : "focus";
      let layer = ghostLayers.get(slot);
      if (!layer) {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;
        layer = { canvas, ctx, look: "", shapes: null, view: null };
        ghostLayers.set(slot, layer);
      }
      const { canvas, ctx } = layer;
      const sized = canvas.width === overlayCanvas.width && canvas.height === overlayCanvas.height;
      const view = layer.view;
      if (
        sized &&
        layer.look === look &&
        layer.shapes === shapes &&
        view &&
        view.k === t.k &&
        view.x === t.x &&
        view.y === t.y
      )
        return canvas;
      if (!sized) {
        canvas.width = overlayCanvas.width;
        canvas.height = overlayCanvas.height;
      }
      Object.assign(layer, { look, shapes, view: t });
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr * t.k, 0, 0, dpr * t.k, dpr * t.x, dpr * t.y);
      const style = { muted: look !== "plain", dimmed: look === "dimmed" };
      for (const ghost of shapes.ghosts) {
        const box = ghostBox(ghost, t);
        if (box.x1 < 0 || box.y1 < 0 || box.x0 > canvas.width || box.y0 > canvas.height) continue;
        drawGhost(ctx, ghost.item, t.k, style);
      }
      return canvas;
    }

    /** A ghost's area on the canvas in whole device pixels, with room for its outline. */
    function ghostBox(ghost: OverlayGhost, t: ZoomTransform): DeviceBox {
      const pad = 3;
      return {
        x0: Math.floor((ghost.x0 * t.k + t.x - pad) * dpr),
        y0: Math.floor((ghost.y0 * t.k + t.y - pad) * dpr),
        x1: Math.ceil((ghost.x1 * t.k + t.x + pad) * dpr),
        y1: Math.ceil((ghost.y1 * t.k + t.y + pad) * dpr),
      };
    }

    function drawSizeOverlays(t: ZoomTransform) {
      if (!overlayMode() || !state.layers.countries) return;
      if (state.compareMode !== "always") {
        for (const item of overlayFocusItems()) {
          if (!item.apparent) continue;
          drawApparentFill(overCtx, item, t.k);
          strokeApparent(overCtx, item, t.k);
        }
        return;
      }
      const layer = ghostLayer(t);
      if (!layer) return;
      const focused = shapes.ghosts
        .filter(({ item }) => item.name === state.selected || item.name === hoverName)
        .map((ghost) => ghostBox(ghost, t));

      // The stored picture everywhere except around the focused countries...
      overCtx.save();
      overCtx.setTransform(1, 0, 0, 1, 0, 0);
      for (const box of focused) {
        const around = new Path2D();
        around.rect(0, 0, layer.width, layer.height);
        around.rect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
        overCtx.clip(around, "evenodd");
      }
      overCtx.drawImage(layer, 0, 0);
      overCtx.restore();
      if (!focused.length) return;

      // ...and there, the stripes that touch that area, drawn in order.
      overCtx.save();
      const world = overCtx.getTransform();
      overCtx.setTransform(1, 0, 0, 1, 0, 0);
      overCtx.beginPath();
      for (const box of focused) overCtx.rect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
      overCtx.clip();
      overCtx.setTransform(world);
      for (const ghost of shapes.ghosts) {
        const box = ghostBox(ghost, t);
        if (focused.some((f) => box.x0 < f.x1 && box.x1 > f.x0 && box.y0 < f.y1 && box.y1 > f.y0)) {
          const { name } = ghost.item;
          drawGhost(overCtx, ghost.item, t.k, {
            muted: name !== state.selected && name !== hoverName,
            dimmed: Boolean(state.selected) && name !== state.selected,
          });
        }
      }
      overCtx.restore();
    }

    /** The hovered and the selected country, redrawn on top with a strong outline. */
    function drawFocus(set: ShapeSet, zoomK: number, detail = zoomK) {
      for (const item of overlayFocusItems(set)) {
        const hovering = hoverName === item.name;
        const outline = outlineAt(item, zoomK);
        overCtx.fillStyle = item.color;
        overCtx.fill(outline);
        if (hovering) {
          overCtx.fillStyle = MAP.hoverFill;
          overCtx.fill(outline);
        }
        overCtx.strokeStyle = hovering ? MAP.hover : MAP.selected;
        overCtx.lineWidth = (hovering ? 1.85 : 1.7) / zoomK;
        overCtx.miterLimit = MITER_LIMIT;
        overCtx.stroke(outline);
        drawWater(overCtx, set, zoomK, { detail, clipPath: outline });
      }
    }

    function drawOverlay() {
      syncOverlayLegendFocus();
      overCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      overCtx.clearRect(0, 0, width, height);
      if (state.proposal === "pair") {
        const detail = currentTransform.k;
        inPairHalves(overCtx, (half, view) => drawFocus(half.shapes, view.k, detail));
        if (interacting || (!state.layers.cities && !state.layers.labels)) return;
        // The same dots in both halves, a little smaller where the maps are.
        const dot = Math.max(0.8, Math.min(1, detail * (pairHalves[1]?.scale ?? 1)));
        const titles = [...stage.querySelectorAll<HTMLElement>(".pair-name")].map((title): LabelBox => ({
          x: title.offsetLeft,
          y: title.offsetTop,
          w: title.offsetWidth,
          h: title.offsetHeight,
        }));
        for (const { half, view } of pairViews()) {
          overCtx.save();
          overCtx.beginPath();
          overCtx.rect(...half.frame);
          overCtx.clip();
          drawPlaces(half.shapes, view, half.frame, { detail, dot, taken: titles });
          overCtx.restore();
        }
        return;
      }
      // Mid-gesture the canvas is moved by CSS from the last painted view, so draw in that view.
      const t = baked;
      overCtx.save();
      overCtx.translate(t.x, t.y);
      overCtx.scale(t.k, t.k);
      drawFocus(shapes, t.k);
      drawSizeOverlays(t);
      overCtx.restore();
      if (!interacting) drawPlaces(shapes, t, [0, 0, width, height]);
    }

    /** City dots and names inside `frame`. Names stay off `taken`; where two would overlap, the more important one stays. */
    function drawPlaces(
      set: ShapeSet,
      view: ZoomTransform,
      [left, top, w, h]: PairHalf["frame"],
      { detail = view.k, dot = 1, taken = [] }: { detail?: number; dot?: number; taken?: LabelBox[] } = {},
    ) {
      if (!state.layers.cities && !state.layers.labels) return;
      const compact = isCompactView();
      const hideGhostsNow = currentHideGhosts();
      overCtx.save();
      overCtx.font = "600 12px 'Source Sans 3', 'Segoe UI', sans-serif";
      overCtx.textBaseline = "middle";
      const labelCandidates: { place: Place; x: number; y: number }[] = [];
      for (const { place, xy } of placesOf(set)) {
        if (hideGhostsNow.length && hiddenBySizeOverlay(xy)) continue;
        const [x, y] = view.apply(xy);
        if (x < left - 40 || y < top - 20 || x > left + w + 40 || y > top + h + 20) continue;
        if (showCityDot(place, detail, compact)) {
          overCtx.beginPath();
          overCtx.fillStyle = place.capital ? MAP.capital : MAP.city;
          overCtx.arc(x, y, (place.capital ? 3.2 : 2.1) * dot, 0, Math.PI * 2);
          overCtx.fill();
          overCtx.strokeStyle = MAP.cityHalo;
          overCtx.lineWidth = 1;
          overCtx.stroke();
        }
        if (showPlaceLabel(place, detail, compact)) {
          labelCandidates.push({ place, x, y });
        }
      }
      labelCandidates.sort((a, b) => placePriority(b.place) - placePriority(a.place));
      const placed = [...taken];
      overCtx.strokeStyle = MAP.labelHalo;
      overCtx.lineWidth = 3;
      overCtx.lineJoin = "round";
      overCtx.fillStyle = MAP.label;
      for (const item of labelCandidates) {
        const box = { x: item.x + 4, y: item.y - 7, w: overCtx.measureText(item.place.name).width + 8, h: 14 };
        if (placed.some((other) => boxesOverlap(box, other))) continue;
        placed.push(box);
        overCtx.strokeText(item.place.name, item.x + 6, item.y);
        overCtx.fillText(item.place.name, item.x + 6, item.y);
      }
      overCtx.restore();
    }

    function viewLonLat(transform: ZoomTransform) {
      if (!projection || !transform || !transform.k) return null;
      const invert = projection.invert;
      if (!invert) return null;
      const lonlat = invert.call(projection, [
        (width / 2 - transform.x) / transform.k,
        (height / 2 - transform.y) / transform.k,
      ]);
      if (!lonlat || !Number.isFinite(lonlat[0]) || !Number.isFinite(lonlat[1])) return null;
      return lonlat;
    }

    /**
     * Fits the map to the stage again. The zoom and the place in the middle stay,
     * unless the view is `reset` or the whole map should be `centered` at the same zoom.
     * At a new size, the whole map stays whole and a country just selected is framed again.
     */
    function layout({
      reset = false,
      centered = false,
      refit = true,
    }: { reset?: boolean; centered?: boolean; refit?: boolean } = {}) {
      const prev = currentTransform;
      // Read before the new size: the middle of the old stage isn't the middle of the new one.
      const lonlat = reset || centered ? null : viewLonLat(prev);
      const whole = Boolean(projection) && sameView(prev, homeView(prev.k));
      const framed = sameView(prev, framedView) ? selectedFeature() : null;
      width = stage.clientWidth || atlasView.clientWidth;
      height = stage.clientHeight || atlasView.clientHeight;
      if (refit) fittedStage = null;
      const shapesBefore = shapes;
      refreshShapes();
      sizeCanvases();
      let next = d3.zoomIdentity;
      if (centered || (refit && whole && !reset)) next = homeView(prev.k);
      else if (!reset && shapes !== shapesBefore) {
        next = (refit && framed && framing(framed)) || (lonlat && viewOn(lonlat, prev.k)) || prev;
        if (refit && framed) framedView = next;
      } else if (!reset) next = prev;
      currentTransform = next;
      d3.select(stage).call(zoom.transform, next);
      requestPaint();
      syncMapCenterStatus();
      syncProposalChrome();
    }

    function syncProposalChrome() {
      document.querySelectorAll<HTMLButtonElement>("[data-proposal]").forEach((button) => {
        const active = button.dataset.proposal === state.proposal;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-checked", String(active));
      });
      const morphPanel = document.getElementById("morph-panel");
      if (morphPanel) morphPanel.hidden = state.proposal !== "morph";
      const overlayPanel = document.getElementById("overlay-panel");
      if (overlayPanel) overlayPanel.hidden = state.proposal !== "overlay";
      const range = document.getElementById("morph-range");
      if (range instanceof HTMLInputElement) range.value = String(Math.round(state.morphT * 1000));
      const legend = document.getElementById("overlay-legend");
      if (legend && !hatchHome()) legend.hidden = true;
      stage.classList.toggle("is-turning", canTurnCanvas());
      stage.classList.toggle("is-pair", state.proposal === "pair");
    }

    function applyProposal(next: CompareProposal) {
      if (next === state.proposal) {
        closeSheets(true);
        return;
      }
      // Part of the way to Mercator the whole map may sit off centre, which Equal Earth doesn't need.
      const centered = worldView() && state.proposal === "morph" && state.morphT > 0.001;
      state.proposal = next;
      if (next === "morph") state.morphT = 0;
      hoverName = null;
      hideTip();
      layout({ refit: false, centered });
      syncProjectionUI();
      const feature = selectedFeature();
      if (feature) updateCountryInfo(feature);
      syncLocation("replace");
      closeSheets(true);
    }

    function hitCache(items: CountryCacheItem[], x: number, y: number) {
      for (let i = items.length - 1; i >= 0; i -= 1) {
        const item = items[i];
        if (!item) continue;
        const [[x0, y0], [x1, y1]] = item.bounds;
        if (x < x0 || y < y0 || x > x1 || y > y1) continue;
        if (mapCtx.isPointInPath(outlinePath(item.outline), x * dpr, y * dpr, "evenodd")) return item;
      }
      return null;
    }

    function pairSideAt(screenX: number, screenY: number) {
      return pairViews().find(
        ({
          half: {
            frame: [x, y, w, h],
          },
        }) => screenX >= x && screenX < x + w && screenY >= y && screenY < y + h,
      );
    }

    function countryAt(screenX: number, screenY: number) {
      if (state.proposal === "pair") {
        const side = pairSideAt(screenX, screenY);
        return side ? hitCache(side.half.shapes.items, ...side.view.invert([screenX, screenY])) : null;
      }
      return hitCache(shapes.items, ...currentTransform.invert([screenX, screenY]));
    }

    function countryInCenter() {
      const [, equalEarth] = pairHalves;
      return countryAt(...(equalEarth?.middle ?? ([width / 2, height / 2] as [number, number])));
    }

    function syncMapCenterStatus() {
      const status = document.getElementById("map-center-status");
      if (!status) return;
      const hit = countryInCenter();
      const next = hit ? t("stageCenterCountry", { name: hit.name }) : "";
      if (status.textContent !== next) status.textContent = next;
    }

    function overlayAt(screenX: number, screenY: number) {
      if (state.compareMode !== "always" || !overlayMode()) return null;
      const xy = currentTransform.invert([screenX, screenY]);
      if (!validPoint(xy)) return null;
      const [x, y] = xy;
      for (let i = shapes.ghosts.length - 1; i >= 0; i -= 1) {
        const ghost = shapes.ghosts[i];
        if (mercatorFactor(ghost.item.name) < OVERLAY_HOVER_MIN_FACTOR) continue;
        if (x < ghost.x0 || x > ghost.x1 || y < ghost.y0 || y > ghost.y1) continue;
        const local: [number, number] = [
          ghost.centroid[0] + (x - ghost.centroid[0]) / ghost.scale,
          ghost.centroid[1] + (y - ghost.centroid[1]) / ghost.scale,
        ];
        if (pointInPath2d(outlinePath(ghost.item.outline), local)) return ghost.item;
      }
      return null;
    }

    function countryHitAt(screenX: number, screenY: number) {
      return countryAt(screenX, screenY) ?? overlayAt(screenX, screenY);
    }

    function cityAt(screenX: number, screenY: number) {
      if (!state.layers.cities) return null;
      const side = state.proposal === "pair" ? pairSideAt(screenX, screenY) : null;
      const view = side?.view ?? currentTransform;
      const compact = isCompactView();
      const hide = currentHideGhosts().length > 0;
      for (const { place, xy } of placesOf(side?.half.shapes ?? shapes)) {
        if (!showCityDot(place, currentTransform.k, compact)) continue;
        const [x, y] = view.apply(xy);
        const r = place.capital ? 6 : 4;
        if ((screenX - x) ** 2 + (screenY - y) ** 2 > r * r) continue;
        if (hide && hiddenBySizeOverlay(xy)) continue;
        return place;
      }
      return null;
    }

    function showTip(x: number, y: number, text: string) {
      tooltip.hidden = false;
      tooltip.textContent = text;
      tooltip.style.left = `${x}px`;
      tooltip.style.top = `${y}px`;
    }

    function hideTip() {
      tooltip.hidden = true;
    }

    function syncOverlayLegendFocus() {
      const legend = document.getElementById("overlay-legend");
      if (!legend) return;
      const selected = Boolean(state.selected) && !info.hidden && info.classList.contains("is-country");
      legend.classList.toggle("is-focus", Boolean(hoverName) || selected);
    }

    function dockLegend() {
      const legend = document.getElementById("overlay-legend");
      const home = document.getElementById("legend-home");
      if (!legend || !home) return;
      const overlay = overlayMode();
      const placeOpen = !info.hidden;
      const foldIntoCard = placeOpen && overlay && !isCompactView();
      const target = foldIntoCard ? info : home;
      if (legend.parentElement !== target) {
        if (target === home) home.prepend(legend);
        else target.append(legend);
      }
      legend.hidden = foldIntoCard ? false : !overlay;
    }

    function hidePlace() {
      const hadSelection = state.selected !== null;
      state.selected = null;
      lastCity = null;
      info.hidden = true;
      const actions = document.getElementById("card-actions");
      if (actions) actions.hidden = true;
      const status = document.getElementById("copy-status");
      if (status) status.textContent = "";
      dockLegend();
      const measures = document.getElementById("info-measures");
      if (measures) {
        measures.replaceChildren();
        measures.hidden = true;
      }
      requestPaint({ map: false });
      syncOverlayLegendFocus();
      if (hadSelection) syncLocation("push");
    }

    function dismissSelection() {
      const hadInfo = !info.hidden;
      const hadSelected = state.selected !== null;
      const hadHover = hoverName !== null;
      if (!hadInfo && !hadSelected && !hadHover) return false;
      hoverName = null;
      hideTip();
      hidePlace();
      return true;
    }

    function measureMark(kind: MeasureKind, fill?: string) {
      if (kind === "true" || kind === "mercator") {
        const mark = document.createElement("span");
        mark.className = kind === "true" ? "swatch swatch-ee" : "swatch swatch-merc";
        if (kind === "true" && fill) mark.style.background = fill;
        mark.setAttribute("aria-hidden", "true");
        return mark;
      }
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "icon");
      svg.setAttribute("viewBox", "0 0 16 16");
      svg.setAttribute("aria-hidden", "true");
      // A square with its width and height marked: this row compares sizes. The square ends
      // where the swatches of the other rows end; only the arrow reaches above the text.
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute(
        "d",
        "M2.5 5.5h6a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1z" +
          "M1.5 2.5h8M2.75 1.25 1.5 2.5l1.25 1.25M8.25 1.25 9.5 2.5 8.25 3.75" +
          "M13.5 5.5v7M12.25 6.75 13.5 5.5l1.25 1.25M12.25 11.25l1.25 1.25 1.25-1.25",
      );
      svg.append(path);
      return svg;
    }

    function renderMeasures(rows: MeasureRow[]) {
      const dl = document.getElementById("info-measures");
      if (!dl) return;
      dl.replaceChildren();
      if (!rows.length) {
        dl.hidden = true;
        return;
      }
      dl.hidden = false;
      for (const row of rows) {
        const wrap = document.createElement("div");
        const dt = document.createElement("dt");
        dt.append(measureMark(row.kind, row.fill));
        const dd = document.createElement("dd");
        const named = document.createElement("span");
        named.className = "measure-label";
        named.textContent = row.label;
        const value = document.createElement("span");
        value.className = "measure-value";
        const figure = document.createElement("span");
        figure.dir = "ltr";
        figure.textContent = row.value;
        value.append(figure);
        dd.append(named, value);
        wrap.append(dt, dd);
        dl.append(wrap);
      }
    }

    function selectedFeature() {
      if (!state.selected) return null;
      return countries.features.find((d) => d.properties.name === state.selected) || null;
    }

    function updateCountryInfo(feature: CountryFeature) {
      const stats = sizeIndex.get(feature.properties.name) ?? { trueKm2: 0, ratio: null };
      info.hidden = false;
      info.classList.add("is-country");
      info.classList.remove("is-city");
      requireElement("info-title").textContent = feature.properties.name;
      const comparing = overlayMode();
      const meta = requireElement("info-meta");
      const area = requireElement("info-area");
      const name = feature.properties.name;
      const note = sizeNote(stats.ratio);
      meta.textContent = "";
      if (note) {
        area.textContent = comparing ? t("countryExplainOn", { name, note }) : t("countryExplainOff", { name, note });
      } else {
        area.textContent = t("countryExplainSame", { name });
      }

      const rows: MeasureRow[] = [
        {
          kind: "true",
          label: t("trueArea"),
          value: formatAreaKm2(stats.trueKm2),
          fill: colorFor(feature.properties.name),
        },
      ];
      const measure = inflationMeasure(stats.ratio);
      if (measure && stats.ratio) {
        rows.push({
          kind: "mercator",
          label: t("looksMercator"),
          value: formatAreaKm2(stats.trueKm2 * stats.ratio, { approx: true }),
        });
        rows.push({
          kind: "ratio",
          label: measure.label,
          value: measure.value,
        });
      }
      renderMeasures(rows);
      const actions = document.getElementById("card-actions");
      const jsonLink = document.getElementById("country-json");
      const slug = slugifyPlaceName(feature.properties.name);
      if (actions) actions.hidden = false;
      if (jsonLink instanceof HTMLAnchorElement) {
        jsonLink.href = `/data/countries/${slug}.json`;
        jsonLink.setAttribute("download", `${slug}.json`);
      }
      const status = document.getElementById("copy-status");
      if (status) status.textContent = "";
    }

    function revealPlace(focusInfo: boolean) {
      info.hidden = false;
      closeSearch();
      dockLegend();
      if (!focusInfo) return;
      focusOverlayControl(requireElement("info-close"));
    }

    function showPlace(place: Place, focusInfo = false) {
      const hadSelection = state.selected !== null;
      state.selected = null;
      lastCity = place;
      const kind = place.capital ? t("capital") : t("city");
      info.classList.add("is-city");
      info.classList.remove("is-country");
      requireElement("info-title").textContent = place.name;
      requireElement("info-meta").textContent = [kind, place.country, formatPop(place.pop)]
        .filter((part): part is string => Boolean(part))
        .join(" · ");
      renderMeasures([]);
      requireElement("info-area").textContent = "";
      const actions = document.getElementById("card-actions");
      if (actions) actions.hidden = true;
      syncOverlayLegendFocus();
      if (hadSelection) {
        requestPaint({ map: false });
        if (!applyingUrl) syncLocation("push");
      }
      revealPlace(focusInfo);
    }

    function selectCountry(feature: CountryFeature, focusInfo = false) {
      const changed = state.selected !== feature.properties.name;
      state.selected = feature.properties.name;
      lastCity = null;
      updateCountryInfo(feature);
      if (state.proposal !== "pair" || !worldView()) zoomToFeature(feature);
      requestPaint({ map: false });
      if (changed && !applyingUrl) {
        track("select_country", { name: feature.properties.name });
        syncLocation("push");
      }
      revealPlace(focusInfo);
    }

    function featureByName(name: string) {
      return countries.features.find((d) => d.properties.name === name) ?? null;
    }

    function applyUrlView(view: AtlasUrlView) {
      const centerChanged = view.center !== state.center;
      const proposalChanged = view.proposal !== state.proposal;
      state.compareMode = view.compareMode;
      state.proposal = view.proposal;
      state.center = view.center;
      state.about = view.about;
      state.lang = view.lang ?? defaultAtlasLocale();
      if (state.lang !== currentAtlasLocale()) applyAtlasLocale(state.lang);
      Object.assign(state.layers, view.layers);
      ensureWater();
      ensurePlaces();
      syncSettingsChrome();
      syncProjectionUI();
      const resolved = view.country
        ? matchPlaceName(
            countries.features.map((d) => d.properties.name),
            view.country,
          )
        : null;
      const feature = resolved ? featureByName(resolved) : null;
      applyingUrl = true;
      try {
        if (centerChanged || proposalChanged) layout({ reset: true });
        else requestPaint();
        if (feature) selectCountry(feature);
        else hidePlace();
        syncAboutDialog();
      } finally {
        applyingUrl = false;
      }
      applyDocumentTitle();
      syncHeadLinks();
    }

    /** The transform that puts a country in the middle, with room for its Mercator stripes. */
    function framing(feature: CountryFeature) {
      const item = shapes.byName.get(feature.properties.name);
      if (!item) return null;
      const { mainBounds: bounds, centroid: origin } = item;
      let inflate = 1;
      if (overlayMode()) {
        const stats = sizeIndex.get(feature.properties.name);
        if (stats && stats.ratio != null && stats.ratio > 1.12) inflate = Math.sqrt(stats.ratio);
      }
      const x0 = origin[0] + (bounds[0][0] - origin[0]) * inflate;
      const y0 = origin[1] + (bounds[0][1] - origin[1]) * inflate;
      const x1 = origin[0] + (bounds[1][0] - origin[0]) * inflate;
      const y1 = origin[1] + (bounds[1][1] - origin[1]) * inflate;
      const dx = Math.max(x1 - x0, 1);
      const dy = Math.max(y1 - y0, 1);
      const scale = Math.max(1.05, Math.min(16, 0.78 / Math.max(dx / width, dy / height)));
      return d3.zoomIdentity
        .translate(width / 2, height / 2)
        .scale(scale)
        .translate(-origin[0], -origin[1]);
    }

    function zoomToFeature(feature: CountryFeature) {
      const view = framing(feature);
      if (!view) return;
      framedView = view;
      d3.select(stage).call(zoom.transform, view);
    }

    function zoomToPoint(x: number, y: number, scale: number) {
      d3.select(stage).call(
        zoom.transform,
        d3.zoomIdentity
          .translate(width / 2, height / 2)
          .scale(scale)
          .translate(-x, -y),
      );
    }

    function hideSearchResults() {
      results.hidden = true;
      results.replaceChildren();
      searchEmpty.hidden = true;
      searchEmpty.textContent = "";
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.removeAttribute("aria-activedescendant");
    }

    function runCommand(command: AtlasCommand) {
      hideSearchResults();
      searchInput.value = "";
      searchReturn = null;
      closeSheets();
      closeSearch();
      stage.focus({ preventScroll: true });
      if (command.control) document.querySelector<HTMLElement>(command.control)?.click();
      else setShortcuts(!shortcutsOn);
      const status = document.getElementById("map-center-status");
      const copy = atlasMessages();
      const now = command.on && (command.on() ? copy.commandOn : copy.commandOff);
      if (status) status.textContent = [command.label(copy), now].filter(Boolean).join(" · ");
    }

    function commandRow(command: AtlasCommand): SearchRow {
      const copy = atlasMessages();
      return {
        name: command.label(copy),
        meta: [command.group?.(copy), command.on?.() ? copy.commandOn : ""].filter(Boolean).join(" · "),
        run: () => runCommand(command),
      };
    }

    function countryRow(feature: CountryFeature): SearchRow {
      return {
        name: feature.properties.name,
        meta: t("searchKindCountry"),
        run: () => {
          leaveSearch(feature.properties.name);
          selectCountry(feature, true);
        },
      };
    }

    function cityRow(place: Place): SearchRow {
      return {
        name: place.name,
        meta: `${place.country || t("city")}${place.capital ? ` · ${t("cityMetaCapital")}` : ""}`,
        run: () => {
          leaveSearch(place.name);
          const xy = projection([place.lon, place.lat]);
          if (!xy) return;
          showPlace(place, true);
          zoomToPoint(xy[0], xy[1], 8);
        },
      };
    }

    function leaveSearch(text: string) {
      hideSearchResults();
      searchInput.value = text;
      searchReturn = null;
      closeSheets();
      closeSearch();
    }

    /** What the list offers before anything is typed: striking countries, then a few actions. */
    function suggestions(): SearchRow[] {
      const striking = countries.features
        .flatMap((feature) => {
          const size = sizeIndex.get(feature.properties.name);
          return size?.ratio && size.trueKm2 > 1e6 && feature.properties.name !== "Antarctica"
            ? [{ feature, ratio: size.ratio }]
            : [];
        })
        .sort((a, b) => b.ratio - a.ratio)
        .slice(0, 3);
      const first = ["[data-proposal", "#mercator-toggle", '[data-layer="cities"]'];
      const actions = atlasCommands().filter(
        ({ control, on }) =>
          first.some((start) => control.startsWith(start)) && !(control.startsWith("[data-proposal") && on?.()),
      );
      return [
        ...striking.map(({ feature }) => countryRow(feature)),
        ...actions.map(commandRow),
        {
          name: t("commandAll"),
          meta: "/",
          run: () => {
            searchInput.value = "/";
            focusSearchQuietly();
            search("/");
          },
        },
      ];
    }

    function search(query: string) {
      const q = foldText(query.trim());
      if (!q) {
        showResults(suggestions(), "");
        return;
      }
      if (q.startsWith("/")) {
        const typed = query.trim().slice(1).trim();
        showResults(
          atlasCommands()
            .filter((command) => matchesCommand(command, typed))
            .map(commandRow),
          t("commandEmpty", { query: typed }),
        );
        return;
      }
      const actions =
        q.length < 2
          ? []
          : atlasCommands()
              .filter((command) => matchesCommand(command, q))
              .slice(0, 3)
              .map(commandRow);
      const places = [
        ...countries.features
          .filter((d) => foldText(d.properties.name).includes(q))
          .slice(0, 6)
          .map(countryRow),
        ...placeList
          .filter((d) => foldText(d.name).includes(q))
          .slice(0, 6)
          .map(cityRow),
      ].slice(0, 8 - actions.length);
      showResults([...places, ...actions], t("searchEmpty", { query: query.trim() }));
    }

    function showResults(rows: SearchRow[], emptyText: string) {
      results.replaceChildren();
      results.scrollTop = 0;
      searchInput.removeAttribute("aria-activedescendant");
      results.hidden = !rows.length;
      searchInput.setAttribute("aria-expanded", String(rows.length > 0));
      searchEmpty.hidden = rows.length > 0;
      searchEmpty.textContent = rows.length ? "" : emptyText;
      rows.forEach((row, index) => {
        const item = document.createElement("li");
        item.setAttribute("role", "presentation");
        const button = document.createElement("button");
        button.type = "button";
        // Reached with the arrow keys, so that Tab goes past the list.
        button.tabIndex = -1;
        button.id = `search-opt-${index}`;
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", "false");
        button.append(row.name);
        if (row.meta) {
          const meta = document.createElement("small");
          meta.textContent = row.meta;
          button.append(meta);
        }
        button.addEventListener("click", row.run);
        button.addEventListener("focus", () => {
          results.querySelectorAll<HTMLElement>("[role='option']").forEach((node) => {
            node.classList.toggle("is-active", node === button);
            node.setAttribute("aria-selected", String(node === button));
          });
          searchInput.setAttribute("aria-activedescendant", button.id);
        });
        item.append(button);
        results.append(item);
      });
    }

    stage.addEventListener("pointermove", (event) => {
      if (interacting || inspectOnTap()) return;
      const [vx, vy] = d3.pointer(event, atlasView);
      const [sx, sy] = d3.pointer(event, stage);
      pendingPointer = { vx, vy, sx, sy };
      scheduleOverlay();
    });

    stage.addEventListener("pointerleave", () => {
      pendingPointer = null;
      if (inspectOnTap()) return;
      hoverName = null;
      hideTip();
      requestPaint({ map: false });
    });

    // A press that travels is a drag, also where dragging does nothing. It must not select what is under its end.
    let pressedAt: [number, number] | null = null;
    stage.addEventListener("pointerdown", (event) => {
      pressedAt = [event.clientX, event.clientY];
    });

    stage.addEventListener("click", (event) => {
      if (pressedAt && Math.hypot(event.clientX - pressedAt[0], event.clientY - pressedAt[1]) > 4) return;
      const [sx, sy] = d3.pointer(event, stage);
      const city = cityAt(sx, sy);
      if (city) {
        closeSheets();
        showPlace(city);
        const xy = projection([city.lon, city.lat]);
        if (xy && (state.proposal !== "pair" || !worldView())) zoomToPoint(xy[0], xy[1], 8);
        return;
      }
      const hit = countryHitAt(sx, sy);
      if (hit) {
        closeSheets();
        if (inspectOnTap()) hoverName = hit.name;
        selectCountry(hit.feature);
      } else {
        hoverName = null;
        hidePlace();
      }
    });

    searchInput.addEventListener("input", () => {
      closeSheets();
      loadPlaces();
      search(searchInput.value);
    });
    const openResults = () => {
      loadPlaces();
      if (!quietSearchFocus && results.hidden) search(searchInput.value);
    };
    searchInput.addEventListener("focus", openResults);
    searchInput.addEventListener("click", openResults);
    requireElement("search-panel").addEventListener("focusout", (event) => {
      const next = event.relatedTarget;
      if (next instanceof Node && !requireElement("search-panel").contains(next)) hideSearchResults();
    });
    searchInput.addEventListener("keydown", (event) => {
      if (event.isComposing) return;
      if (event.key === "Enter" && searchInput.value.replace("/", "").trim() && !results.hidden) {
        results.querySelector<HTMLButtonElement>("button")?.click();
        event.preventDefault();
        return;
      }
      if (event.key === "Escape" && searchReturn && !searchInput.value) {
        const back = searchReturn;
        searchReturn = null;
        hideSearchResults();
        closeSearch();
        back.focus({ preventScroll: true });
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.key === "ArrowDown") openResults();
      if (event.key === "ArrowDown" && !results.hidden) {
        const first = results.querySelector<HTMLButtonElement>("button");
        if (first) {
          first.focus();
          event.preventDefault();
        }
        return;
      }
      if (event.key !== "Escape") return;
      if (!results.hidden) {
        hideSearchResults();
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (searchInput.value) {
        searchInput.value = "";
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (document.getElementById("search-panel")?.classList.contains("is-open")) {
        closeSearch(true);
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (dismissSelection()) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      searchInput.blur();
      event.stopPropagation();
    });
    results.addEventListener("keydown", (event) => {
      if (!(event.target instanceof HTMLButtonElement)) return;
      const buttons = [...results.querySelectorAll<HTMLButtonElement>("button")];
      const index = buttons.indexOf(event.target);
      if (index < 0) return;
      if (event.key === "ArrowDown") {
        buttons[Math.min(index + 1, buttons.length - 1)]?.focus();
        event.preventDefault();
      } else if (event.key === "ArrowUp") {
        if (index === 0) focusSearchQuietly();
        else buttons[index - 1]?.focus();
        event.preventDefault();
      }
    });

    function syncProjectionUI() {
      dockCompareControls();
      const overlay = overlayMode();
      const legendCompare = document.getElementById("legend-compare");
      if (legendCompare) legendCompare.hidden = !overlay;
      dockLegend();
      const overlayPanel = document.getElementById("overlay-panel");
      if (overlayPanel) overlayPanel.hidden = state.proposal !== "overlay";
      const mercatorToggle = document.getElementById("mercator-toggle");
      if (mercatorToggle) {
        mercatorToggle.setAttribute("aria-checked", String(state.compareMode !== "off"));
      }
      stage.setAttribute(
        "aria-label",
        overlay
          ? state.compareMode === "always"
            ? t("stageAriaAlways")
            : inspectOnTap()
              ? t("stageAriaTap")
              : t("stageAriaHover")
          : t("stageAriaPlain"),
      );
    }

    function applyCompareMode(mode: CompareMode) {
      if (mode === state.compareMode) return;
      state.compareMode = mode;
      syncProjectionUI();
      const feature = selectedFeature();
      if (feature) updateCountryInfo(feature);
      requestPaint({ map: false });
      track("compare_mode", { mode });
      syncLocation("replace");
    }

    document.querySelectorAll<HTMLButtonElement>("[data-proposal]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        const next = button.dataset.proposal;
        if (isAtlasProposalName(next)) applyProposal(next);
      });
    });
    requireElement("compare-type-toggle").addEventListener("click", preparePair);
    requireElement("compare-type-menu").addEventListener("pointerdown", (event) => event.stopPropagation());
    requireElement("overlay-panel").addEventListener("pointerdown", (event) => event.stopPropagation());
    requireElement("morph-panel").addEventListener("pointerdown", (event) => event.stopPropagation());

    let morphFrame = 0;
    const morphRange = document.getElementById("morph-range");
    const paintMorph = (draft: boolean) => {
      if (!(morphRange instanceof HTMLInputElement)) return;
      const prev = currentTransform;
      const lonlat = viewLonLat(prev);
      const before = state.morphT;
      state.morphT = Number(morphRange.value) / 1000;
      refreshShapes({ draft });
      if (worldView()) {
        // Sliding back to Equal Earth eases a map moved up or down to the middle again.
        const lon = state.center - state.turnLon;
        const lat = lonlat && before > 0.001 ? lonlat[1] * Math.min(1, state.morphT / before) : 0;
        const equator = projection([lon, 0]);
        const place = projection([lon, lat]);
        currentTransform = tiltedView(homeView(prev.k), equator && place ? (equator[1] - place[1]) * prev.k : 0);
      } else {
        currentTransform = (lonlat && viewOn(lonlat, prev.k)) ?? prev;
      }
      const next = currentTransform;
      d3.select(stage).call(zoom.transform, next);
      mapDirty = true;
      paint();
      syncProposalChrome();
      syncProjectionUI();
    };
    if (morphRange instanceof HTMLInputElement) {
      morphRange.addEventListener("input", () => {
        if (morphFrame) return;
        morphFrame = requestAnimationFrame(() => {
          morphFrame = 0;
          paintMorph(true);
        });
      });
      morphRange.addEventListener("change", () => {
        if (morphFrame) {
          cancelAnimationFrame(morphFrame);
          morphFrame = 0;
        }
        paintMorph(false);
      });
    }

    /** Fingers, or the mouse, pressed on the map in Pair. */
    const pairFingers = new Map<number, [number, number]>();
    let turnMoved = false;
    let turnFrame = 0;
    let turnPointer: {
      id: number;
      x: number;
      y: number;
      lon: number;
      degreesPerPx: number;
      view: ZoomTransform;
      dy: number;
    } | null = null;

    /** How far to turn per pixel so that land stays under the pointer, at the latitude where the drag starts. */
    function degreesPerPixel(event: PointerEvent) {
      const at = d3.pointer(event, stage);
      const side = state.proposal === "pair" ? pairSideAt(...at) : null;
      const target = side?.half.shapes.projection ?? projection;
      const view = side?.view ?? currentTransform;
      const lat = Math.max(-80, Math.min(80, target.invert?.(view.invert(at))?.[1] || 0));
      const lon = state.center - state.turnLon;
      const from = target([lon, lat]);
      const to = target([lon + 1, lat]);
      return from && to ? 1 / ((to[0] - from[0]) * view.k) : 0.35;
    }

    const paintTurn = (draft: boolean) => {
      refreshShapes({ draft });
      if (turnPointer && canTiltCanvas()) {
        d3.select(stage).call(zoom.transform, tiltedView(turnPointer.view, turnPointer.dy));
      }
      mapDirty = true;
      paint();
    };
    stage.addEventListener("pointerdown", (event) => {
      if (!canTurnCanvas() || event.button || pairFingers.size) return;
      turnMoved = false;
      turnPointer = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        lon: state.turnLon,
        degreesPerPx: degreesPerPixel(event),
        view: currentTransform,
        dy: 0,
      };
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener("pointermove", (event) => {
      if (!turnPointer || turnPointer.id !== event.pointerId) return;
      const dx = event.clientX - turnPointer.x;
      turnPointer.dy = event.clientY - turnPointer.y;
      if (Math.hypot(dx, turnPointer.dy) > 4) turnMoved = true;
      if (!turnMoved) return;
      state.turnLon = turnPointer.lon + dx * turnPointer.degreesPerPx;
      framedView = null;
      if (turnFrame) return;
      turnFrame = requestAnimationFrame(() => {
        turnFrame = 0;
        paintTurn(true);
      });
    });
    const endTurn = (event: PointerEvent) => {
      if (!turnPointer || turnPointer.id !== event.pointerId) return;
      if (turnFrame) {
        cancelAnimationFrame(turnFrame);
        turnFrame = 0;
      }
      if (turnMoved) paintTurn(false);
      turnPointer = null;
      stage.classList.toggle("is-turning", canTurnCanvas());
    };
    stage.addEventListener("pointerup", endTurn);
    stage.addEventListener("pointercancel", endTurn);

    // Pair: one finger or the mouse moves both maps, two fingers or the wheel zoom them.
    // Meanwhile a picture of each half is moved, as the other types do with the whole map.
    let pairPicture: { canvas: HTMLCanvasElement; views: ZoomTransform[] } | null = null;
    let pairFrame = 0;
    let pairWheelTimer = 0;
    let pairGrab: { side: number; point: [number, number]; spread: number; k: number; from: [number, number] } | null =
      null;

    function startPairMove() {
      if (pairPicture) return;
      interacting = true;
      stage.classList.add("is-zooming");
      pendingPointer = null;
      hoverName = null;
      hideTip();
      paint();
      const canvas = document.createElement("canvas");
      canvas.width = mapCanvas.width;
      canvas.height = mapCanvas.height;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(mapCanvas, 0, 0);
      ctx?.drawImage(overlayCanvas, 0, 0);
      pairPicture = { canvas, views: pairViews().map(({ view }) => view) };
    }

    function paintPairMove() {
      pairFrame = 0;
      if (!pairPicture) return;
      const { canvas, views } = pairPicture;
      overCtx.clearRect(0, 0, width, height);
      mapCtx.fillStyle = MAP.ocean;
      mapCtx.fillRect(0, 0, width, height);
      for (const [index, { half, view }] of pairViews().entries()) {
        const before = views[index];
        if (!before) continue;
        const [x, y, w, h] = half.frame;
        const grown = view.k / before.k;
        mapCtx.save();
        mapCtx.beginPath();
        mapCtx.rect(x, y, w, h);
        mapCtx.clip();
        mapCtx.translate(view.x - before.x * grown, view.y - before.y * grown);
        mapCtx.scale(grown, grown);
        mapCtx.drawImage(canvas, x * dpr, y * dpr, w * dpr, h * dpr, x, y, w, h);
        mapCtx.restore();
      }
      drawPairDivider();
    }

    function requestPairMove() {
      pairFrame ||= requestAnimationFrame(paintPairMove);
    }

    function endPairMove() {
      clearTimeout(pairWheelTimer);
      pairWheelTimer = 0;
      if (!pairPicture && !shapes.draft) return;
      cancelAnimationFrame(pairFrame);
      pairFrame = 0;
      pairPicture = null;
      if (shapes.draft) refreshShapes();
      // d3 keeps the zoom for the buttons and the other types; its "end" repaints the map.
      d3.select(stage).call(zoom.transform, currentTransform);
    }

    /** Takes hold of the map where the fingers are now. */
    function grabPair() {
      const [a, b] = [...pairFingers.values()];
      if (!a || (!b && worldView())) {
        pairGrab = null;
        return;
      }
      const from: [number, number] = b ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : a;
      const under = pairSideAt(...from);
      const side = under ? pairHalves.indexOf(under.half) : 1;
      pairGrab = {
        side,
        point: pairPoint(side, from),
        spread: b ? Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])) : 0,
        k: currentTransform.k,
        from,
      };
    }

    stage.addEventListener("pointerdown", (event) => {
      if (state.proposal !== "pair" || event.button || pairFingers.size > 1) return;
      if (pairWheelTimer) endPairMove();
      if (turnPointer && turnPointer.id !== event.pointerId) {
        // A second finger makes the turn a pinch. Full detail comes back when it ends.
        cancelAnimationFrame(turnFrame);
        turnFrame = 0;
        turnPointer = null;
        if (turnMoved) paintTurn(true);
      }
      pairFingers.set(event.pointerId, d3.pointer(event, stage));
      stage.setPointerCapture(event.pointerId);
      grabPair();
    });
    stage.addEventListener("pointermove", (event) => {
      if (!pairFingers.has(event.pointerId)) return;
      pairFingers.set(event.pointerId, d3.pointer(event, stage));
      if (!pairGrab) return;
      const [a, b] = [...pairFingers.values()];
      if (!a) return;
      const at: [number, number] = b ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : a;
      if (!b && !pairPicture && Math.hypot(at[0] - pairGrab.from[0], at[1] - pairGrab.from[1]) <= 4) return;
      startPairMove();
      const k = b ? (pairGrab.k * Math.hypot(a[0] - b[0], a[1] - b[1])) / pairGrab.spread : pairGrab.k;
      movePair(pairGrab.side, pairGrab.point, at, Math.max(ZOOM_RANGE[0], Math.min(ZOOM_RANGE[1], k)));
      requestPairMove();
    });
    const releasePair = (event: PointerEvent) => {
      if (!pairFingers.delete(event.pointerId)) return;
      grabPair();
      if (!pairFingers.size) endPairMove();
    };
    stage.addEventListener("pointerup", releasePair);
    stage.addEventListener("pointercancel", releasePair);

    stage.addEventListener(
      "wheel",
      (event) => {
        if (state.proposal !== "pair") return;
        event.preventDefault();
        if (pairFingers.size) return;
        const at = d3.pointer(event, stage);
        const under = pairSideAt(...at);
        if (!under) return;
        const k = currentTransform.k * 2 ** wheelDoublings(event);
        const side = pairHalves.indexOf(under.half);
        startPairMove();
        movePair(side, pairPoint(side, at), at, Math.max(ZOOM_RANGE[0], Math.min(ZOOM_RANGE[1], k)));
        requestPairMove();
        clearTimeout(pairWheelTimer);
        pairWheelTimer = window.setTimeout(endPairMove, 150);
      },
      { passive: false },
    );

    document.querySelectorAll<HTMLElement>("[data-center]").forEach((button) => {
      button.addEventListener("click", () => {
        state.center = Number(button.dataset.center);
        state.turnLon = 0;
        syncSettingsChrome();
        layout({ centered: true });
        syncLocation("replace");
      });
    });

    document.querySelectorAll<HTMLInputElement>("[data-layer]").forEach((input) => {
      input.addEventListener("change", () => {
        const layer = input.dataset.layer;
        if (!isLayerName(layer)) return;
        state.layers[layer] = input.checked;
        ensureWater();
        ensurePlaces();
        requestPaint();
        syncLocation("replace");
      });
      input.addEventListener("click", (event) => event.stopPropagation());
    });

    const controls = requireElement("atlas-controls");
    controls.addEventListener("click", (event) => event.stopPropagation());
    controls.addEventListener("pointerdown", (event) => event.stopPropagation());

    requireElement("atlas-zoom").addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const action = target.closest("[data-zoom]")?.getAttribute("data-zoom") ?? undefined;
      if (!isZoomAction(action)) return;
      if (action === "home") {
        state.turnLon = 0;
        layout({ reset: true });
        return;
      }
      d3.select(stage).call(zoom.scaleBy, action === "in" ? 2 : 0.5);
    });

    requireElement("info-close").addEventListener("click", (event) => {
      event.stopPropagation();
      dismissSelection();
      if (searchInput.offsetParent) focusSearchQuietly();
      else stage.focus();
    });

    let viewportFrame = 0;
    const scheduleViewportChange = () => {
      if (!viewportFrame) viewportFrame = requestAnimationFrame(onViewportChange);
    };
    window.addEventListener("resize", scheduleViewportChange);
    window.visualViewport?.addEventListener("resize", scheduleViewportChange);

    function onViewportChange() {
      viewportFrame = 0;
      layout();
      paint();
      syncProjectionUI();
      if (!isCompactView()) closeSearch();
    }

    atlas = { resize: () => layout(), dismissSelection, applyCompareMode };
    syncProjectionUI();
    onAtlasLocaleChange(() => {
      syncProjectionUI();
      const feature = selectedFeature();
      if (feature) updateCountryInfo(feature);
      else if (lastCity && !info.hidden) showPlace(lastCity);
      if (!results.hidden) search(searchInput.value);
    });
    layout({ reset: true });
    applyingUrl = true;
    try {
      if (bootUrl.country) {
        const resolved = matchPlaceName(
          countries.features.map((d) => d.properties.name),
          bootUrl.country,
        );
        const feature = resolved ? featureByName(resolved) : null;
        if (feature) selectCountry(feature);
      }
    } finally {
      applyingUrl = false;
    }
    syncLocation("replace");
    window.addEventListener("popstate", () => {
      applyUrlView(parseAtlasUrl(location.search));
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestPaint());
    }

    let waterRequested = false;
    let placesRequested = false;

    function loadPlaces() {
      if (placesRequested) return;
      placesRequested = true;
      void fetchJson<Place[]>("/data/places.json")
        .then((loaded) => {
          if (!isPlaceList(loaded)) return;
          placeList = loaded;
          citySource = placeList.filter((place) => place.capital || place.rank <= 3 || place.pop >= 1e6);
          for (const set of [shapes, ...shapeSets.values()]) set.places = undefined;
          requestPaint({ map: false });
          const panel = document.getElementById("search-panel");
          if (
            panel?.classList.contains("is-open") ||
            document.activeElement === searchInput ||
            Boolean(searchInput.value) ||
            !results.hidden
          ) {
            search(searchInput.value);
          }
        })
        .catch(() => {
          placesRequested = false;
        });
    }

    function ensurePlaces() {
      if (!state.layers.cities && !state.layers.labels) return;
      loadPlaces();
    }

    async function loadWater() {
      if (waterRequested) return;
      waterRequested = true;
      try {
        const [lakesGeo, riversGeo] = await Promise.all([
          fetchJson<LakeCollection>("/data/lakes-50m.geojson"),
          fetchJson<RiverCollection>("/data/rivers-50m.geojson"),
        ]);
        if (!lakesGeo || !riversGeo) {
          waterRequested = false;
          return;
        }
        lakes = lakesGeo.features.filter((d: LakeFeature) => d.properties.scalerank <= 2);
        rivers = riversGeo.features.filter((d: RiverFeature) => d.properties.featurecla !== "Lake Centerline");
        for (const set of [shapes, ...shapeSets.values()]) {
          set.lakes = undefined;
          set.rivers = undefined;
        }
        requestPaint();
      } catch {
        waterRequested = false;
        // Countries already painted; lakes and rivers stay empty.
      }
    }

    /** Swaps the light map for the detailed one. If the download fails, the next zoom tries again. */
    async function loadDetail() {
      if (detailRequested) return;
      detailRequested = true;
      const pending = detailFetch ?? fetchDetail();
      detailFetch = null;
      try {
        const full = await pending;
        countries = topojson.feature(full, full.objects.countries) as CountryCollection;
      } catch {
        // The light map is already on screen.
        detailRequested = false;
        return;
      }
      shapeSets.clear();
      building.clear();
      await prepareShapes(makeActiveProjection(width, height), activeKind());
      if (state.proposal === "pair") {
        await prepareShapes(makeFittedProjection("mercator", pairAreas().mercatorArea), "mercator");
      }
      // Mid-drag the light map stays; letting go draws the full one.
      if (shapes.draft) return;
      refreshShapes();
      requestPaint();
    }

    function ensureWater() {
      if (!state.layers.lakes && !state.layers.rivers) return;
      void loadWater();
    }

    ensureWater();
    ensurePlaces();
    if (detailFetch) void loadDetail();
    atlasLoading = false;
  }

  let sheetFocusReturn: HTMLElement | null = null;

  const searchPanelHome = document.createComment("search-panel-home");
  requireElement("search-panel").before(searchPanelHome);
  let searchToggleLock = false;

  function dockSearchPanel() {
    const panel = requireElement("search-panel");
    if (searchPanelHome.nextSibling !== panel) searchPanelHome.after(panel);
    panel.style.removeProperty("top");
  }

  function hideSearchChrome() {
    const results = document.getElementById("search-results");
    const empty = document.getElementById("search-empty");
    if (results) {
      results.hidden = true;
      results.replaceChildren();
    }
    if (empty) {
      empty.hidden = true;
      empty.textContent = "";
    }
    document.getElementById("search")?.setAttribute("aria-expanded", "false");
    document.getElementById("search")?.removeAttribute("aria-activedescendant");
  }

  function closeSearch(restoreFocus = false) {
    const panel = document.getElementById("search-panel");
    const toggle = document.getElementById("search-toggle");
    const wasOpen = Boolean(panel?.classList.contains("is-open"));
    panel?.classList.remove("is-open");
    dockSearchPanel();
    toggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("search-open");
    hideSearchChrome();
    if (!wasOpen) return;
    if (restoreFocus && toggle instanceof HTMLElement) toggle.focus();
  }

  function openSearch() {
    closeDownloads();
    closeSheets();
    const panel = requireElement("search-panel");
    const toggle = document.getElementById("search-toggle");
    const input = requireElement<HTMLInputElement>("search");
    const bar = document.querySelector(".topbar");
    panel.classList.add("is-open");
    toggle?.setAttribute("aria-expanded", "true");
    if (isCompactView()) {
      document.body.classList.add("search-open");
      document.body.append(panel);
      if (bar instanceof HTMLElement) {
        panel.style.top = `${Math.round(bar.getBoundingClientRect().bottom + 8)}px`;
      }
      searchToggleLock = true;
      window.setTimeout(() => {
        searchToggleLock = false;
      }, 400);
    }
    input.focus();
  }

  function sheetInertTargets() {
    return [
      document.querySelector(".skip-link"),
      document.querySelector(".brand"),
      document.getElementById("mercator-toggle"),
      document.getElementById("search-toggle"),
      document.getElementById("search-panel"),
      document.getElementById("about-open"),
      document.getElementById("lang-toggle"),
      document.querySelector("main"),
      document.getElementById("about"),
    ];
  }

  function setSheetInert(on: boolean, live?: HTMLElement) {
    for (const node of sheetInertTargets()) {
      if (!(node instanceof HTMLElement)) continue;
      if (live && (node === live || node.contains(live))) continue;
      node.inert = on;
    }
  }

  function closeDownloads() {
    const menu = document.getElementById("download-menu");
    if (menu instanceof HTMLDetailsElement) menu.open = false;
  }

  function closeSheets(restoreFocus = false) {
    const wasOpen = Boolean(document.querySelector(".sheet.is-open"));
    document.querySelectorAll(".sheet.is-open").forEach((sheet) => sheet.classList.remove("is-open"));
    document.querySelectorAll("[aria-expanded='true'][aria-controls]").forEach((toggle) => {
      if (toggle.id === "search-toggle" || toggle.id === "search") return;
      toggle.setAttribute("aria-expanded", "false");
    });
    document.body.classList.remove("sheet-open");
    setSheetInert(false);
    if (restoreFocus && wasOpen && sheetFocusReturn) {
      sheetFocusReturn.focus();
      sheetFocusReturn = null;
    }
  }

  function toggleSheet(id: string, { modal = true } = {}) {
    const sheet = requireElement(id);
    const button = document.querySelector(`[aria-controls="${id}"]`);
    const open = !sheet.classList.contains("is-open");
    closeDownloads();
    closeSheets();
    if (open) {
      closeSearch();
      sheet.classList.add("is-open");
      if (button instanceof HTMLElement) {
        button.setAttribute("aria-expanded", "true");
        sheetFocusReturn = button;
      }
      if (modal) {
        document.body.classList.add("sheet-open");
        setSheetInert(true, sheet);
      }
      const current = sheet.querySelector<HTMLElement>("[role='menuitemradio'][aria-checked='true']");
      const fallback = sheet.querySelector<HTMLElement>(".sheet-close, [data-lang]");
      focusOverlayControl(current ?? fallback);
    }
  }

  function bindRadioMenu(menuId: string) {
    requireElement(menuId).addEventListener("keydown", (event) => {
      const items = [...requireElement(menuId).querySelectorAll<HTMLElement>("[role='menuitemradio']")];
      if (!items.length) return;
      const current = document.activeElement instanceof HTMLElement ? items.indexOf(document.activeElement) : -1;
      const nextIndex = (from: number, offset: number) => {
        if (from < 0) return offset > 0 ? 0 : items.length - 1;
        return (from + offset + items.length) % items.length;
      };
      const rtl = document.documentElement.dir === "rtl";
      const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
      const prevKey = rtl ? "ArrowRight" : "ArrowLeft";
      if (event.key === "ArrowDown" || event.key === nextKey) {
        items[nextIndex(current, 1)]?.focus();
        event.preventDefault();
      } else if (event.key === "ArrowUp" || event.key === prevKey) {
        items[nextIndex(current, -1)]?.focus();
        event.preventDefault();
      } else if (event.key === "Home") {
        items[0]?.focus();
        event.preventDefault();
      } else if (event.key === "End") {
        items[items.length - 1]?.focus();
        event.preventDefault();
      }
    });
  }

  bindRadioMenu("lang-menu");
  bindRadioMenu("compare-type-menu");

  requireElement("mercator-toggle").addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  requireElement("mercator-toggle").addEventListener("click", (event) => {
    event.stopPropagation();
    closeSheets();
    closeSearch();
    atlas?.applyCompareMode(state.compareMode === "off" ? "always" : "off");
  });
  requireElement("lang-toggle").addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  requireElement("lang-toggle").addEventListener("click", (event) => {
    event.stopPropagation();
    toggleSheet("lang-menu", { modal: isCompactView() });
  });
  document.querySelectorAll<HTMLElement>("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.lang;
      if (!isAtlasLocale(next) || next === state.lang) {
        closeSheets(true);
        return;
      }
      persistAtlasLocale(next);
      track("language", { lang: next });
      const country = state.selected ? slugifyPlaceName(state.selected) : null;
      const search = formatAtlasSearch(state);
      location.assign(`${formatAtlasPath(next, country)}${search ? `?${search}` : ""}${location.hash}`);
    });
  });
  requireElement("atlas-controls-toggle").addEventListener("click", (event) => {
    event.stopPropagation();
    toggleSheet("atlas-controls");
  });
  requireElement("compare-type-toggle").addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  requireElement("compare-type-toggle").addEventListener("click", (event) => {
    event.stopPropagation();
    toggleSheet("compare-type-menu", { modal: false });
  });
  document.querySelectorAll(".sheet-close").forEach((button) => {
    button.addEventListener("click", () => closeSheets(true));
  });
  requireElement("sheet-backdrop").addEventListener("click", () => {
    closeSheets(true);
    closeSearch(true);
  });

  document.querySelector(".skip-link")?.addEventListener("click", (event) => {
    event.preventDefault();
    closeSheets();
    closeSearch();
    requireElement("atlas-stage").focus();
  });
  document.getElementById("search-toggle")?.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  document.getElementById("search-toggle")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (searchToggleLock) return;
    const panel = requireElement("search-panel");
    if (panel.classList.contains("is-open")) closeSearch(true);
    else openSearch();
  });

  document.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    const searchPanel = document.querySelector(".search-panel");
    const searchToggle = document.getElementById("search-toggle");
    if (
      searchPanel &&
      !searchPanel.contains(target) &&
      !(searchToggle instanceof Node && searchToggle.contains(target))
    ) {
      hideSearchChrome();
      closeSearch();
    }
    const sheet = document.querySelector(".sheet.is-open");
    if (!sheet) return;
    const toggle = document.querySelector(`[aria-controls="${sheet.id}"]`);
    if (sheet.contains(target) || (toggle instanceof Node && toggle.contains(target))) return;
    closeSheets();
  });

  document.querySelectorAll<HTMLElement>("[data-download-map]").forEach((link) => {
    link.addEventListener("click", () => {
      const layer = link.dataset.downloadMap;
      if (isWallLayer(layer)) track("download_map", { layer });
    });
  });

  function githubRepo() {
    return (window.EQUAL_EARTH_SITE && window.EQUAL_EARTH_SITE.githubRepo) || "brunocabezas/equal-earth-map";
  }

  function renderAboutVersion() {
    const el = document.getElementById("about-version");
    if (!el) return;
    const version = window.EQUAL_EARTH_VERSION;
    const sha = version?.commit;
    const short = version?.short || (sha ? sha.slice(0, 7) : "");
    const tag = version?.tag;
    if (!sha || short === "local") {
      el.textContent = t("versionLocal");
      return;
    }
    const date = version?.builtAt ? String(version.builtAt).slice(0, 10) : "";
    const parts: Array<string | HTMLAnchorElement> = [`${t("versionLabel")} `];
    if (tag) {
      const tagLink = document.createElement("a");
      tagLink.className = "rev";
      tagLink.href = `https://github.com/${githubRepo()}/releases/tag/${tag}`;
      tagLink.target = "_blank";
      tagLink.rel = "noopener noreferrer";
      tagLink.tabIndex = -1;
      tagLink.textContent = tag;
      parts.push(tagLink, " · ");
    }
    const link = document.createElement("a");
    link.className = "rev";
    link.href = `https://github.com/${githubRepo()}/commit/${sha}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.tabIndex = -1;
    link.textContent = short;
    parts.push(link);
    if (date) parts.push(` · ${date}`);
    el.replaceChildren(...parts);
  }

  document.getElementById("about-open")?.addEventListener("click", () => {
    closeDownloads();
    state.about = true;
    openAboutDialog();
    syncLocation("push");
  });
  requireElement("about-close").addEventListener("click", () => about.close());
  about.addEventListener("click", (event) => {
    if (event.target === about) about.close();
  });
  about.addEventListener("close", () => {
    if (applyingUrl) return;
    if (!state.about) return;
    state.about = false;
    syncLocation("replace");
  });
  renderAboutVersion();
  onAtlasLocaleChange(() => {
    refreshBrandHome();
    applyDocumentTitle();
    renderAboutVersion();
  });

  window.addEventListener("keydown", (event) => {
    const sheet = document.querySelector<HTMLElement>(".sheet.is-open");
    if (sheet && event.key === "Tab") {
      const items = [
        ...sheet.querySelectorAll<HTMLElement>(
          "button, input, select, textarea, a[href], [tabindex]:not([tabindex='-1'])",
        ),
      ].filter((node) => !node.hasAttribute("disabled") && node.getClientRects().length > 0);
      if (items.length) {
        const first = items[0];
        const last = items[items.length - 1];
        const inside = sheet.contains(document.activeElement);
        if (!inside) {
          (event.shiftKey ? last : first).focus();
          event.preventDefault();
          return;
        }
        if (event.shiftKey && document.activeElement === first) {
          last.focus();
          event.preventDefault();
          return;
        }
        if (!event.shiftKey && document.activeElement === last) {
          first.focus();
          event.preventDefault();
          return;
        }
      }
    }
    const plainKey = shortcutsOn && !event.ctrlKey && !event.metaKey && !event.altKey && !event.isComposing;
    if (plainKey && event.key === "/" && !isTypingIn(event.target) && !about.open) {
      event.preventDefault();
      openSearchFromKey();
      return;
    }
    if (event.target instanceof HTMLElement && event.target.matches("input, textarea")) return;
    const zoomRoot = document.getElementById("atlas-zoom");
    if (!zoomRoot) return;
    const mapKeysBlocked =
      about.open ||
      Boolean(document.querySelector(".sheet.is-open")) ||
      Boolean(document.getElementById("search-panel")?.classList.contains("is-open")) ||
      Boolean(document.getElementById("search-results") && !document.getElementById("search-results")?.hidden);
    if (plainKey && !mapKeysBlocked) {
      if (event.key === "+" || event.key === "=") zoomRoot.querySelector<HTMLElement>("[data-zoom=in]")?.click();
      if (event.key === "-" || event.key === "_") zoomRoot.querySelector<HTMLElement>("[data-zoom=out]")?.click();
      if (event.key === "0") zoomRoot.querySelector<HTMLElement>("[data-zoom=home]")?.click();
    }
    if (event.key === "Escape") {
      const results = document.getElementById("search-results");
      const empty = document.getElementById("search-empty");
      if ((results && !results.hidden) || (empty && !empty.hidden)) {
        hideSearchChrome();
        const active = document.activeElement;
        if (active instanceof HTMLElement && results?.contains(active)) {
          focusSearchQuietly();
        }
        event.preventDefault();
        return;
      }
      if (document.getElementById("search-panel")?.classList.contains("is-open")) {
        closeSearch(true);
        event.preventDefault();
        return;
      }
      if (document.querySelector(".sheet.is-open")) {
        closeSheets(true);
        event.preventDefault();
        return;
      }
      const downloadMenu = document.getElementById("download-menu");
      if (downloadMenu instanceof HTMLDetailsElement && downloadMenu.open) {
        downloadMenu.open = false;
        event.preventDefault();
        return;
      }
      if (about.open) {
        about.close();
        event.preventDefault();
        return;
      }
      const stage = document.getElementById("atlas-stage");
      const onStage = document.activeElement === stage;
      const dismissed = atlas?.dismissSelection() ?? false;
      if (onStage && stage) {
        stage.blur();
        event.preventDefault();
        return;
      }
      if (dismissed) event.preventDefault();
    }
  });

  const downloadMenu = document.getElementById("download-menu");
  downloadMenu?.addEventListener("toggle", () => {
    if (downloadMenu instanceof HTMLDetailsElement && downloadMenu.open) {
      closeSheets();
      closeSearch();
    }
  });
  document.addEventListener("click", (event) => {
    if (!(downloadMenu instanceof HTMLDetailsElement) || !downloadMenu.open) return;
    if (event.target instanceof Node && downloadMenu.contains(event.target)) return;
    downloadMenu.open = false;
  });
  downloadMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (downloadMenu instanceof HTMLDetailsElement) downloadMenu.open = false;
    });
  });

  async function copyPlain(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  function setCopyStatus(message: string) {
    const status = document.getElementById("copy-status");
    if (status) status.textContent = message;
  }

  function countryCanonicalUrl() {
    if (!state.selected) return new URL(formatAtlasPath(state.lang, null), siteOrigin()).href;
    return new URL(formatAtlasPath(state.lang, slugifyPlaceName(state.selected)), siteOrigin()).href;
  }

  document.getElementById("copy-link")?.addEventListener("click", async () => {
    const ok = await copyPlain(countryCanonicalUrl());
    setCopyStatus(ok ? t("linkCopied") : t("copyFailed"));
  });

  document.getElementById("copy-json")?.addEventListener("click", async () => {
    if (!state.selected) return;
    const slug = slugifyPlaceName(state.selected);
    const pending = fetch(`/data/countries/${slug}.json`, { signal: AbortSignal.timeout(DATA_TIMEOUT_MS) }).then(
      async (response) => {
        if (!response.ok) throw new Error("json");
        return response.text();
      },
    );
    let ok = false;
    if (typeof ClipboardItem === "function" && navigator.clipboard?.write) {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": pending.then((text) => new Blob([text], { type: "text/plain" })),
          }),
        ]);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      try {
        ok = await copyPlain(await pending);
      } catch {
        ok = false;
      }
    }
    setCopyStatus(ok ? t("jsonCopied") : t("copyFailed"));
  });

  void initAtlas();
})();
