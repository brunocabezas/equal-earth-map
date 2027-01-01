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

const EN: AtlasMessages = {
  metaTitle: "Equal Earth Projection — Interactive True-Size World Atlas",
  metaDescription:
    "Equal Earth atlas: a true-size world map, unlike Mercator. See Africa's real size, search countries, and download the data.",
  ogImageAlt: "Equal Earth projection political world map with true country sizes, unlike Mercator",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "Interactive Equal Earth projection atlas. An equal-area true-size world map with real country sizes, unlike Mercator, plus Natural Earth vectors and downloadable wall maps.",
  jsonLdDatasetDescription:
    "Public-domain Natural Earth 1:50 million vectors used by this Equal Earth projection atlas to draw an equal-area true-size world map, including countries, lakes, rivers, and populated places.",
  jsonLdKeywords:
    "Equal Earth, Equal Earth projection, equal-area projection, Mercator, Mercator projection, world map, true size map, real size map, interactive atlas, Africa true size",
  skipToSearch: "Skip to map",
  brandHome: "Equal Earth home",
  tagline: "Equal Earth projection, not Mercator",
  language: "Language",
  languageMenu: "Language",
  mercatorSize: "Mercator",
  mercatorShort: "Mercator",
  mercatorCompact: "Mercator",
  mercatorOff: "Stripes off",
  mercatorOffShort: "Stripes off",
  mercatorOffCompact: "Off",
  mercatorMenu: "When to show Mercator stretch",
  mercatorAria: "Mercator comparison",
  mercatorAriaHidden: "Mercator comparison off",
  compareAlways: "Every country",
  compareHover: "When I point",
  compareTap: "When I tap",
  compareHide: "Hide comparison",
  hintAlways: "Coral stripes show how large countries look on Mercator.",
  hintHover: "Point at a country to see Mercator’s apparent size.",
  hintTap: "Tap a country to see Mercator’s apparent size.",
  hintOff: "Equal Earth only. Mercator stripes are hidden.",
  search: "Search",
  searchCountryOrCity: "Search a country or city",
  searchPlaceholder: "Greenland, Africa…",
  searchResults: "Search results",
  searchEmpty: "No places match “{query}”. Try another spelling, or pan the map.",
  commandOn: "On",
  commandOff: "Off",
  commandAll: "All commands",
  commandKeys: "Single-key shortcuts",
  commandEmpty: "No command matches “{query}”.",
  layers: "Layers",
  closeLayers: "Close layers",
  mapLayers: "Map layers",
  layerLakes: "Lakes",
  layerRivers: "Rivers",
  layerCities: "Cities",
  layerLabels: "Labels",
  layerGraticule: "Lat/long grid",
  layerMore: "More layers",
  moreMapLayers: "More map layers",
  centerMap: "Center map",
  about: "About",
  atlasView: "Interactive Equal Earth atlas",
  loading: "Loading Natural Earth data…",
  loadError: "Could not load map data. Try again.",
  canvasFail: "This browser cannot draw the map. Try again.",
  tryAgain: "Try again",
  clearSelection: "Clear selection",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  resetView: "Reset view",
  compareType: "Comparison",
  compareTypeMenu: "Comparison type",
  compareOverlay: "Overlay",
  compareMorph: "Morph",
  comparePair: "Pair",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "Blend from Equal Earth toward Mercator",
  mapCenter: "Map center",
  centerAfrica: "Africa",
  centerAmericas: "Americas",
  centerPacific: "Pacific",
  centerAfricaTitle: "Center on Africa",
  centerAmericasTitle: "Center on the Americas",
  centerPacificTitle: "Center on the Pacific",
  legendEqualEarth: "This map: Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "Looks this size on Mercator",
  legendMercatorShort: "Mercator",
  legendLead: "Filled countries are true size. Coral stripes are how they look on Mercator.",
  legendLeadCompact: "Filled land is true size. Stripes are Mercator.",
  close: "Close",
  politicalMap: "Political map",
  physicalMap: "Physical map",
  aboutTitle: "An interactive Equal Earth projection atlas",
  aboutP1:
    "This is an interactive atlas. You can pan, zoom, and search. The map uses the Equal Earth projection, not Mercator.",
  aboutP2:
    "Mercator is the usual web map method from 1569. It stretches land near the poles so compass directions stay straight. Greenland looks similar in size to Africa on those maps. Africa is about 14 times larger.",
  aboutP3:
    "An equal-area projection is a flat map that keeps true relative size. No flat map can show the Earth without a trade. Mercator keeps compass direction and loses size. Gall–Peters keeps size and stretches continent shapes. Equal Earth keeps true size with more familiar shapes.",
  aboutP4:
    "In September 2026, the UN General Assembly adopted Correct the Map. The resolution is a request, not a law. Togo and the African Union led the campaign. It asks schools, governments, and tech companies to use equal-area maps such as Equal Earth.",
  aboutVote: "General Assembly vote",
  voteInFavor: "In favor",
  voteAgainst: "Against",
  voteAbstained: "Abstained",
  voteAgainstWho: "United States",
  voteAbstainedWho: "Estonia, Georgia, Lithuania, Moldova, Serbia, and Ukraine",
  aboutP5:
    "Ukraine and Serbia said they support true continent size. They objected to how some Equal Earth political maps draw disputed land. The resolution does not set borders.",
  aboutVoteRecord: "Recorded vote on 4 September 2026.",
  aboutVoteLink: "UN News report on the vote",
  aboutP6:
    "Filled countries are true size. Coral stripes show how large they look on Mercator. Click a country for the numbers.",
  aboutP7:
    "The globe is Natural Earth 1:50 million vectors drawn in Equal Earth. The original wall maps are available as downloads:",
  aboutCredit:
    "Equal Earth projection by Šavrič, Patterson & Jenny. Political map: Tom Patterson, public domain. Physical map: BMZ German edition based on Equal Earth / Natural Earth. This site does not use cookies for visit counts.",
  versionLocal: "Version local",
  versionLabel: "Version",
  equatorBarely: "Mercator barely changes this country’s size.",
  compactOutline: "The stripes are how large this looks on Mercator.",
  equatorNoOutline: "Near the equator the two projections agree closely on size, so there are no extra stripes.",
  equalEarthTrue: "Equal Earth keeps relative area true.",
  wouldAppear: "This land would appear {note} than its true size.",
  equatorAgree: "Near the equator Mercator and Equal Earth agree on size.",
  countryExplainOn: "Equal Earth shows {name} at its true size. Mercator draws it {note}.",
  countryExplainOff: "Equal Earth shows {name} at its true size. Mercator would draw it {note}.",
  countryExplainSame: "Equal Earth shows {name} at its true size. Near the equator, Mercator barely changes it.",
  looksSmaller: "{n}× smaller",
  looksLarger: "{n}× larger",
  trueArea: "True area",
  looksMercator: "Looks this size on Mercator",
  difference: "Difference",
  largerMercator: "{n}× larger in Mercator",
  smallerMercator: "{n}× smaller in Mercator",
  largerMercatorLabel: "Larger in Mercator",
  smallerMercatorLabel: "Smaller in Mercator",
  capital: "Capital",
  city: "City",
  country: "Country",
  cityMetaCapital: "capital",
  popMillion: "{n} million",
  popThousand: "{n} thousand",
  stageAriaAlways:
    "Equal Earth map with Mercator size stripes. Arrow keys pan, Enter selects the country in the center, plus and minus zoom, Escape clears the selection or leaves the map.",
  stageAriaTap:
    "Equal Earth map. Tap a country for Mercator size. Arrow keys pan, Enter selects the country in the center, plus and minus zoom, Escape clears the selection or leaves the map.",
  stageAriaHover:
    "Equal Earth map. Hover a country for Mercator size. Arrow keys pan, Enter selects the country in the center, plus and minus zoom, Escape clears the selection or leaves the map.",
  stageAriaPlain:
    "Equal Earth world map. Arrow keys pan, Enter selects the country in the center, plus and minus zoom, Escape clears the selection or leaves the map.",
  stageCenterCountry: "{name} is in the center. Press Enter to select it.",
  searchKindCountry: "Country",
  download: "Download",
  downloadMenu: "Download country data",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "All countries",
  downloadCsvFile: "Countries CSV",
  downloadJsonFile: "Countries JSON",
  aboutUnofficial: "This atlas is not an official map, and it does not set borders.",
  aboutData:
    "Country areas from this atlas, as CSV and JSON. Names stay in English. Figures come from Natural Earth 1:50 million. The files are CC0 public domain.",
  aboutUpdated: "Figures updated 1 January 2027.",
  aboutSourceLink: "Natural Earth",
  aboutContact: "Questions and corrections:",
  aboutContactLink: "GitHub",
  copyLink: "Copy link",
  copyJson: "Copy JSON",
  downloadCountryJson: "Download JSON",
  linkCopied: "Link copied",
  jsonCopied: "JSON copied",
  copyFailed: "Could not copy",
  noscriptTitle: "This atlas needs JavaScript",
  noscriptLead:
    "The interactive Equal Earth map is drawn in the browser. Turn on JavaScript to pan, zoom, and search. The notes and wall maps below still work.",
  noscriptVote:
    "The recorded vote on 4 September 2026 was 164 in favor, 1 against (United States), and 6 abstentions (Estonia, Georgia, Lithuania, Moldova, Serbia, and Ukraine).",
  noscriptData: "Country areas are also available as CSV and JSON:",
  countryStaticLead: "True size on the Equal Earth atlas, compared with Mercator.",
  countryDescRatio:
    "{name} on this Equal Earth atlas covers {area} km². Mercator draws it {note}. Open the map to compare both sizes.",
  countryDescSame:
    "{name} covers {area} km² on this Equal Earth atlas. Near the equator, Mercator barely changes its size.",
  countryDescShort:
    "{name}: true area {area} km² on the Equal Earth map, with a Mercator size comparison and downloadable figures.",
  faq: [
    {
      name: "What is the Equal Earth projection?",
      text: "Equal Earth is an equal-area pseudocylindrical map projection. Continents and countries keep their true relative sizes, with more familiar shapes than Gall–Peters.",
    },
    {
      name: "Why does Africa look larger than on Google Maps?",
      text: "Google Maps uses the Mercator projection, which inflates land near the poles. Africa is about 14 times larger than Greenland. The Equal Earth projection shows that true size relationship.",
    },
    {
      name: "Did the United Nations replace the world map?",
      text: "No. In September 2026 the UN General Assembly adopted Correct the Map, a request to use equal-area map projections such as Equal Earth when country size is compared. The vote was 164 in favor, 1 against (United States), and 6 abstentions (Estonia, Georgia, Lithuania, Moldova, Serbia, and Ukraine). The resolution does not ban Mercator or set borders.",
    },
    {
      name: "What is an equal-area projection?",
      text: "An equal-area projection is a flat map that keeps true relative size. Land that is twice as large on Earth takes about twice the space on the map. Mercator is not equal-area. Equal Earth is.",
    },
    {
      name: "How does the Equal Earth projection differ from Mercator?",
      text: "Mercator keeps compass direction and stretches land near the poles. Equal Earth is an equal-area projection: countries keep true relative size, with more familiar continent shapes than Gall–Peters. This atlas uses Equal Earth and shows Mercator size as a comparison overlay.",
    },
    {
      name: "How big is Africa compared with Greenland?",
      text: "Africa is about 14 times larger than Greenland. On a Mercator web map they can look similar in size because Mercator inflates land near the poles. The Equal Earth projection keeps that 14-to-1 relationship.",
    },
    {
      name: "What data does this atlas use?",
      text: "The interactive atlas uses Natural Earth 1:50 million vectors. The Patterson political and BMZ physical Equal Earth wall maps are available as downloads.",
    },
  ],
};

const ES: AtlasMessages = {
  metaTitle: "Proyección Equal Earth — Atlas mundial a tamaño real",
  metaDescription:
    "Atlas Equal Earth: mapa mundial de tamaño real, a diferencia de Mercator. Mira el tamaño real de África y busca países.",
  ogImageAlt:
    "Mapa político mundial en proyección Equal Earth con el tamaño real de los países, a diferencia de Mercator",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "Atlas interactivo en proyección Equal Earth. Mapa mundial de tamaño real e igual área, a diferencia de Mercator, más vectores de Natural Earth y mapas de pared descargables.",
  jsonLdDatasetDescription:
    "Vectores Natural Earth 1:50 millones de dominio público usados por este atlas en proyección Equal Earth para un mapa mundial de tamaño real e igual área, incluidos países, lagos, ríos y lugares poblados.",
  jsonLdKeywords:
    "Equal Earth, proyección Equal Earth, proyección equivalente, Mercator, proyección Mercator, mapa mundial, mapa a tamaño real, atlas interactivo, África tamaño real",
  skipToSearch: "Ir al mapa",
  brandHome: "Inicio de Equal Earth",
  tagline: "Proyección Equal Earth, no Mercator",
  language: "Idioma",
  languageMenu: "Idioma",
  mercatorSize: "Mercator",
  mercatorShort: "Mercator",
  mercatorCompact: "Mercator",
  mercatorOff: "Sin franjas",
  mercatorOffShort: "Sin franjas",
  mercatorOffCompact: "Ocultas",
  mercatorMenu: "Cuándo mostrar la distorsión Mercator",
  mercatorAria: "Comparación con Mercator",
  mercatorAriaHidden: "Comparación con Mercator desactivada",
  compareAlways: "Todos los países",
  compareHover: "Cuando señalo",
  compareTap: "Cuando pulso",
  compareHide: "Ocultar comparación",
  hintAlways: "Las franjas coral muestran lo grandes que se ven los países en Mercator.",
  hintHover: "Señala un país para ver su tamaño aparente en Mercator.",
  hintTap: "Pulsa un país para ver su tamaño aparente en Mercator.",
  hintOff: "Solo Equal Earth. Las franjas Mercator están ocultas.",
  search: "Buscar",
  searchCountryOrCity: "Busca un país o una ciudad",
  searchPlaceholder: "Groenlandia, África…",
  searchResults: "Resultados de búsqueda",
  searchEmpty: "Ningún lugar coincide con “{query}”. Prueba otra grafía, o recorre el mapa.",
  commandOn: "Activado",
  commandOff: "Desactivado",
  commandAll: "Todos los comandos",
  commandKeys: "Atajos de una tecla",
  commandEmpty: "Ningún comando coincide con “{query}”.",
  layers: "Capas",
  closeLayers: "Cerrar capas",
  mapLayers: "Capas del mapa",
  layerLakes: "Lagos",
  layerRivers: "Ríos",
  layerCities: "Ciudades",
  layerLabels: "Etiquetas",
  layerGraticule: "Rejilla lat/long",
  layerMore: "Más capas",
  moreMapLayers: "Más capas del mapa",
  centerMap: "Centrar mapa",
  about: "Acerca de",
  atlasView: "Atlas interactivo Equal Earth",
  loading: "Cargando datos de Natural Earth…",
  loadError: "No se pudieron cargar los datos del mapa. Inténtalo de nuevo.",
  canvasFail: "Este navegador no puede dibujar el mapa. Inténtalo de nuevo.",
  tryAgain: "Reintentar",
  clearSelection: "Quitar selección",
  zoomIn: "Acercar",
  zoomOut: "Alejar",
  resetView: "Restablecer vista",
  compareType: "Comparación",
  compareTypeMenu: "Tipo de comparación",
  compareOverlay: "Superposición",
  compareMorph: "Transición",
  comparePair: "Lado a lado",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "Pasar de Equal Earth hacia Mercator",
  mapCenter: "Centro del mapa",
  centerAfrica: "África",
  centerAmericas: "Américas",
  centerPacific: "Pacífico",
  centerAfricaTitle: "Centrar en África",
  centerAmericasTitle: "Centrar en las Américas",
  centerPacificTitle: "Centrar en el Pacífico",
  legendEqualEarth: "Este mapa: Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "Así se ve en Mercator",
  legendMercatorShort: "Mercator",
  legendLead: "Los países rellenos son el tamaño real. Las franjas coral son cómo se ven en Mercator.",
  legendLeadCompact: "La tierra rellena es tamaño real. Las franjas son Mercator.",
  close: "Cerrar",
  politicalMap: "Mapa político",
  physicalMap: "Mapa físico",
  aboutTitle: "Un atlas interactivo en proyección Equal Earth",
  aboutP1:
    "Este es un atlas interactivo. Puedes desplazarte, acercar y buscar. El mapa usa la proyección Equal Earth, no Mercator.",
  aboutP2:
    "Mercator es el método habitual de los mapas web, de 1569. Estira la tierra cerca de los polos para que las direcciones de la brújula queden rectas. En esos mapas Groenlandia parece similar en tamaño a África. África es unas 14 veces más grande.",
  aboutP3:
    "Una proyección de áreas equivalentes es un mapa plano que conserva el tamaño relativo real. Ningún mapa plano muestra la Tierra sin un intercambio. Mercator conserva la dirección de la brújula y pierde el tamaño. Gall–Peters conserva el tamaño y estira las formas de los continentes. Equal Earth conserva el tamaño real con formas más familiares.",
  aboutP4:
    "En septiembre de 2026, la Asamblea General de la ONU adoptó Correct the Map. La resolución es una petición, no una ley. Togo y la Unión Africana lideraron la campaña. Pide a escuelas, gobiernos y empresas tecnológicas que usen mapas de áreas equivalentes como Equal Earth.",
  aboutVote: "Votación de la Asamblea General",
  voteInFavor: "A favor",
  voteAgainst: "En contra",
  voteAbstained: "Abstenciones",
  voteAgainstWho: "Estados Unidos",
  voteAbstainedWho: "Estonia, Georgia, Lituania, Moldavia, Serbia y Ucrania",
  aboutP5:
    "Ucrania y Serbia dijeron que apoyan el tamaño real de los continentes. Objetaron cómo algunos mapas políticos Equal Earth dibujan tierras en disputa. La resolución no fija fronteras.",
  aboutVoteRecord: "Votación registrada el 4 de septiembre de 2026.",
  aboutVoteLink: "Informe de UN News sobre la votación",
  aboutP6:
    "Los países rellenos son el tamaño real. Las franjas coral muestran lo grandes que se ven en Mercator. Haz clic en un país para ver las cifras.",
  aboutP7:
    "El globo son vectores Natural Earth 1:50 millones dibujados en Equal Earth. Los mapas de pared originales están disponibles para descargar:",
  aboutCredit:
    "Proyección Equal Earth de Šavrič, Patterson y Jenny. Mapa político: Tom Patterson, dominio público. Mapa físico: edición alemana del BMZ basada en Equal Earth / Natural Earth. Este sitio no usa cookies para contar visitas.",
  versionLocal: "Versión local",
  versionLabel: "Versión",
  equatorBarely: "Mercator casi no cambia el tamaño de este país.",
  compactOutline: "Las franjas son lo grande que se ve en Mercator.",
  equatorNoOutline: "Cerca del ecuador las dos proyecciones coinciden en el tamaño, así que no hay franjas extra.",
  equalEarthTrue: "Equal Earth conserva el área relativa real.",
  wouldAppear: "Esta tierra aparecería {note} que su tamaño real.",
  equatorAgree: "Cerca del ecuador Mercator y Equal Earth coinciden en el tamaño.",
  countryExplainOn: "Equal Earth muestra {name} en su tamaño real. Mercator lo dibuja {note}.",
  countryExplainOff: "Equal Earth muestra {name} en su tamaño real. Mercator lo dibujaría {note}.",
  countryExplainSame: "Equal Earth muestra {name} en su tamaño real. Cerca del ecuador, Mercator casi no lo cambia.",
  looksSmaller: "{n}× más pequeño",
  looksLarger: "{n}× más grande",
  trueArea: "Área real",
  looksMercator: "Así se ve en Mercator",
  difference: "Diferencia",
  largerMercator: "{n}× más grande en Mercator",
  smallerMercator: "{n}× más pequeño en Mercator",
  largerMercatorLabel: "Más grande en Mercator",
  smallerMercatorLabel: "Más pequeño en Mercator",
  capital: "Capital",
  city: "Ciudad",
  country: "País",
  cityMetaCapital: "capital",
  popMillion: "{n} millones",
  popThousand: "{n} mil",
  stageAriaAlways:
    "Mapa Equal Earth con franjas de tamaño Mercator. Las flechas desplazan, Intro selecciona el país del centro, más y menos acercan, Escape quita la selección o sale del mapa.",
  stageAriaTap:
    "Mapa Equal Earth. Pulsa un país para el tamaño Mercator. Las flechas desplazan, Intro selecciona el país del centro, más y menos acercan, Escape quita la selección o sale del mapa.",
  stageAriaHover:
    "Mapa Equal Earth. Señala un país para el tamaño Mercator. Las flechas desplazan, Intro selecciona el país del centro, más y menos acercan, Escape quita la selección o sale del mapa.",
  stageAriaPlain:
    "Mapa mundial Equal Earth. Las flechas desplazan, Intro selecciona el país del centro, más y menos acercan, Escape quita la selección o sale del mapa.",
  stageCenterCountry: "{name} está en el centro. Pulsa Intro para seleccionarlo.",
  searchKindCountry: "País",
  download: "Descargar",
  downloadMenu: "Descargar datos de países",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "Todos los países",
  downloadCsvFile: "Países en CSV",
  downloadJsonFile: "Países en JSON",
  aboutUnofficial: "Este atlas no es un mapa oficial y no fija fronteras.",
  aboutData:
    "Áreas de los países de este atlas, en CSV y JSON. Los nombres siguen en inglés. Las cifras salen de Natural Earth 1:50 millones. Los archivos son dominio público CC0.",
  aboutUpdated: "Cifras actualizadas el 1 de enero de 2027.",
  aboutSourceLink: "Natural Earth",
  aboutContact: "Preguntas y correcciones:",
  aboutContactLink: "GitHub",
  copyLink: "Copiar enlace",
  copyJson: "Copiar JSON",
  downloadCountryJson: "Descargar JSON",
  linkCopied: "Enlace copiado",
  jsonCopied: "JSON copiado",
  copyFailed: "No se pudo copiar",
  noscriptTitle: "Este atlas necesita JavaScript",
  noscriptLead:
    "El mapa interactivo Equal Earth se dibuja en el navegador. Activa JavaScript para desplazar, acercar y buscar. Las notas y los mapas de pared de abajo siguen funcionando.",
  noscriptVote:
    "La votación registrada del 4 de septiembre de 2026 fue 164 a favor, 1 en contra (Estados Unidos) y 6 abstenciones (Estonia, Georgia, Lituania, Moldavia, Serbia y Ucrania).",
  noscriptData: "Las áreas de los países también están en CSV y JSON:",
  countryStaticLead: "Tamaño real en el atlas Equal Earth, comparado con Mercator.",
  countryDescRatio:
    "{name} en este atlas Equal Earth cubre {area} km². Mercator lo dibuja {note}. Abre el mapa para comparar ambos tamaños.",
  countryDescSame:
    "{name} cubre {area} km² en este atlas Equal Earth. Cerca del ecuador, Mercator casi no cambia su tamaño.",
  countryDescShort:
    "{name}: área real {area} km² en el mapa Equal Earth, con comparación de tamaño Mercator y cifras descargables.",
  faq: [
    {
      name: "¿Qué es la proyección Equal Earth?",
      text: "Equal Earth es una proyección cartográfica cilíndrica equivalente. Continentes y países conservan su tamaño relativo real, con formas más familiares que Gall–Peters.",
    },
    {
      name: "¿Por qué África se ve más grande que en Google Maps?",
      text: "Google Maps usa la proyección Mercator, que infla la tierra cerca de los polos. África es unas 14 veces más grande que Groenlandia. La proyección Equal Earth muestra esa relación de tamaño real.",
    },
    {
      name: "¿Las Naciones Unidas sustituyeron el mapa mundial?",
      text: "No. En septiembre de 2026 la Asamblea General de la ONU adoptó Correct the Map, una petición de usar proyecciones de áreas equivalentes como Equal Earth al comparar el tamaño de los países. La votación fue 164 a favor, 1 en contra (Estados Unidos) y 6 abstenciones (Estonia, Georgia, Lituania, Moldavia, Serbia y Ucrania). La resolución no prohíbe Mercator ni fija fronteras.",
    },
    {
      name: "¿Qué es una proyección de áreas equivalentes?",
      text: "Una proyección de áreas equivalentes es un mapa plano que conserva el tamaño relativo real. Una tierra el doble de grande en la Tierra ocupa el doble de espacio en el mapa. Mercator no es equivalente. Equal Earth sí.",
    },
    {
      name: "¿En qué se diferencia Equal Earth de Mercator?",
      text: "Mercator conserva la dirección de la brújula y estira la tierra cerca de los polos. Equal Earth es equivalente: los países conservan su tamaño relativo real, con formas continentales más familiares que Gall–Peters. Este atlas usa Equal Earth y muestra el tamaño Mercator como una superposición de comparación.",
    },
    {
      name: "¿Cuánto más grande es África que Groenlandia?",
      text: "África es unas 14 veces más grande que Groenlandia. En un mapa web Mercator pueden parecer similares porque Mercator infla la tierra cerca de los polos. Equal Earth mantiene esa relación de 14 a 1.",
    },
    {
      name: "¿Qué datos usa este atlas?",
      text: "El atlas interactivo usa vectores Natural Earth 1:50 millones. Los mapas de pared políticos de Patterson y físicos del BMZ en Equal Earth están disponibles para descargar.",
    },
  ],
};

const FR: AtlasMessages = {
  metaTitle: "Projection Equal Earth — Atlas mondial à taille réelle",
  metaDescription:
    "Atlas Equal Earth : carte mondiale à taille réelle, contrairement à Mercator. Voyez l’Afrique à taille réelle et cherchez un pays.",
  ogImageAlt:
    "Carte politique mondiale en projection Equal Earth avec la taille réelle des pays, contrairement à Mercator",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "Atlas interactif en projection Equal Earth. Carte mondiale à taille réelle, équivalente, contrairement à Mercator, plus les vecteurs Natural Earth et des cartes murales téléchargeables.",
  jsonLdDatasetDescription:
    "Vecteurs Natural Earth 1:50 millions, domaine public, utilisés par cet atlas en projection Equal Earth pour une carte mondiale à taille réelle, y compris pays, lacs, rivières et lieux peuplés.",
  jsonLdKeywords:
    "Equal Earth, projection Equal Earth, projection équivalente, Mercator, projection de Mercator, carte mondiale, carte à taille réelle, atlas interactif, Afrique taille réelle",
  skipToSearch: "Aller à la carte",
  brandHome: "Accueil Equal Earth",
  tagline: "Projection Equal Earth, pas Mercator",
  language: "Langue",
  languageMenu: "Langue",
  mercatorSize: "Mercator",
  mercatorShort: "Mercator",
  mercatorCompact: "Mercator",
  mercatorOff: "Sans hachures",
  mercatorOffShort: "Sans hachures",
  mercatorOffCompact: "Masqué",
  mercatorMenu: "Quand montrer l’étirement Mercator",
  mercatorAria: "Comparaison Mercator",
  mercatorAriaHidden: "Comparaison Mercator désactivée",
  compareAlways: "Tous les pays",
  compareHover: "Quand je pointe",
  compareTap: "Quand je tape",
  compareHide: "Masquer la comparaison",
  hintAlways: "Les hachures corail montrent la taille apparente des pays sur Mercator.",
  hintHover: "Pointez un pays pour voir sa taille apparente sur Mercator.",
  hintTap: "Touchez un pays pour voir sa taille apparente sur Mercator.",
  hintOff: "Equal Earth seulement. Les hachures Mercator sont masquées.",
  search: "Rechercher",
  searchCountryOrCity: "Rechercher un pays ou une ville",
  searchPlaceholder: "Groenland, Afrique…",
  searchResults: "Résultats de recherche",
  searchEmpty: "Aucun lieu ne correspond à « {query} ». Essayez une autre graphie, ou déplacez la carte.",
  commandOn: "Activé",
  commandOff: "Désactivé",
  commandAll: "Toutes les commandes",
  commandKeys: "Raccourcis à une touche",
  commandEmpty: "Aucune commande ne correspond à « {query} ».",
  layers: "Couches",
  closeLayers: "Fermer les couches",
  mapLayers: "Couches de la carte",
  layerLakes: "Lacs",
  layerRivers: "Fleuves",
  layerCities: "Villes",
  layerLabels: "Étiquettes",
  layerGraticule: "Grille lat/long",
  layerMore: "Plus de couches",
  moreMapLayers: "Autres couches de la carte",
  centerMap: "Centrer la carte",
  about: "À propos",
  atlasView: "Atlas interactif Equal Earth",
  loading: "Chargement des données Natural Earth…",
  loadError: "Impossible de charger la carte. Réessayez.",
  canvasFail: "Ce navigateur ne peut pas dessiner la carte. Réessayez.",
  tryAgain: "Réessayer",
  clearSelection: "Effacer la sélection",
  zoomIn: "Zoom avant",
  zoomOut: "Zoom arrière",
  resetView: "Réinitialiser la vue",
  compareType: "Comparaison",
  compareTypeMenu: "Type de comparaison",
  compareOverlay: "Superposition",
  compareMorph: "Transition",
  comparePair: "Côte à côte",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "Passer d’Equal Earth vers Mercator",
  mapCenter: "Centre de la carte",
  centerAfrica: "Afrique",
  centerAmericas: "Amériques",
  centerPacific: "Pacifique",
  centerAfricaTitle: "Centrer sur l’Afrique",
  centerAmericasTitle: "Centrer sur les Amériques",
  centerPacificTitle: "Centrer sur le Pacifique",
  legendEqualEarth: "Cette carte : Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "Taille apparente sur Mercator",
  legendMercatorShort: "Mercator",
  legendLead: "Les pays colorés sont à taille réelle. Les hachures corail sont leur apparence sur Mercator.",
  legendLeadCompact: "Les terres colorées sont à taille réelle. Les hachures sont Mercator.",
  close: "Fermer",
  politicalMap: "Carte politique",
  physicalMap: "Carte physique",
  aboutTitle: "Un atlas interactif en projection Equal Earth",
  aboutP1:
    "Ceci est un atlas interactif. Vous pouvez vous déplacer, zoomer et chercher. La carte utilise la projection Equal Earth, pas Mercator.",
  aboutP2:
    "Mercator est la méthode habituelle des cartes web, datant de 1569. Elle étire les terres près des pôles pour garder les directions de boussole droites. Sur ces cartes, le Groenland paraît de taille similaire à l’Afrique. L’Afrique est environ 14 fois plus grande.",
  aboutP3:
    "Une projection équivalente est une carte plane qui conserve la taille relative réelle. Aucune carte plane ne montre la Terre sans un compromis. Mercator garde la direction de la boussole et perd la taille. Gall–Peters garde la taille et étire les formes des continents. Equal Earth garde la taille réelle avec des formes plus familières.",
  aboutP4:
    "En septembre 2026, l’Assemblée générale des Nations Unies a adopté Correct the Map. La résolution est une demande, pas une loi. Le Togo et l’Union africaine ont mené la campagne. Elle invite écoles, gouvernements et entreprises technologiques à utiliser des cartes équivalentes telles qu’Equal Earth.",
  aboutVote: "Vote de l’Assemblée générale",
  voteInFavor: "Pour",
  voteAgainst: "Contre",
  voteAbstained: "Abstentions",
  voteAgainstWho: "États-Unis",
  voteAbstainedWho: "Estonie, Géorgie, Lituanie, Moldavie, Serbie et Ukraine",
  aboutP5:
    "L’Ukraine et la Serbie ont dit soutenir la taille réelle des continents. Elles ont objecté à la façon dont certaines cartes politiques Equal Earth dessinent des terres disputées. La résolution ne fixe pas les frontières.",
  aboutVoteRecord: "Vote enregistré le 4 septembre 2026.",
  aboutVoteLink: "Article UN News sur le vote",
  aboutP6:
    "Les pays colorés sont à taille réelle. Les hachures corail montrent leur taille apparente sur Mercator. Cliquez un pays pour les chiffres.",
  aboutP7:
    "Le globe est constitué de vecteurs Natural Earth au 1:50 millions dessinés en Equal Earth. Les cartes murales originales sont disponibles en téléchargement :",
  aboutCredit:
    "Projection Equal Earth par Šavrič, Patterson et Jenny. Carte politique : Tom Patterson, domaine public. Carte physique : édition allemande BMZ d’après Equal Earth / Natural Earth. Ce site n’utilise pas de cookies pour compter les visites.",
  versionLocal: "Version locale",
  versionLabel: "Version",
  equatorBarely: "Mercator change à peine la taille de ce pays.",
  compactOutline: "Les hachures sont la taille apparente sur Mercator.",
  equatorNoOutline:
    "Près de l’équateur, les deux projections s’accordent sur la taille, donc il n’y a pas de hachures supplémentaires.",
  equalEarthTrue: "Equal Earth conserve l’aire relative réelle.",
  wouldAppear: "Cette terre paraîtrait {note} que sa taille réelle.",
  equatorAgree: "Près de l’équateur, Mercator et Equal Earth s’accordent sur la taille.",
  countryExplainOn: "Equal Earth montre {name} à sa taille réelle. Mercator le dessine {note}.",
  countryExplainOff: "Equal Earth montre {name} à sa taille réelle. Mercator le dessinerait {note}.",
  countryExplainSame: "Equal Earth montre {name} à sa taille réelle. Près de l’équateur, Mercator le change à peine.",
  looksSmaller: "{n}× plus petit",
  looksLarger: "{n}× plus grand",
  trueArea: "Superficie réelle",
  looksMercator: "Taille apparente sur Mercator",
  difference: "Écart",
  largerMercator: "{n}× plus grand en Mercator",
  smallerMercator: "{n}× plus petit en Mercator",
  largerMercatorLabel: "Plus grand en Mercator",
  smallerMercatorLabel: "Plus petit en Mercator",
  capital: "Capitale",
  city: "Ville",
  country: "Pays",
  cityMetaCapital: "capitale",
  popMillion: "{n} millions",
  popThousand: "{n} mille",
  stageAriaAlways:
    "Carte Equal Earth avec hachures de taille Mercator. Les flèches déplacent, Entrée sélectionne le pays au centre, plus et moins zooment, Échap efface la sélection ou quitte la carte.",
  stageAriaTap:
    "Carte Equal Earth. Touchez un pays pour la taille Mercator. Les flèches déplacent, Entrée sélectionne le pays au centre, plus et moins zooment, Échap efface la sélection ou quitte la carte.",
  stageAriaHover:
    "Carte Equal Earth. Survolez un pays pour la taille Mercator. Les flèches déplacent, Entrée sélectionne le pays au centre, plus et moins zooment, Échap efface la sélection ou quitte la carte.",
  stageAriaPlain:
    "Carte mondiale Equal Earth. Les flèches déplacent, Entrée sélectionne le pays au centre, plus et moins zooment, Échap efface la sélection ou quitte la carte.",
  stageCenterCountry: "{name} est au centre. Appuyez sur Entrée pour le sélectionner.",
  searchKindCountry: "Pays",
  download: "Télécharger",
  downloadMenu: "Télécharger les données des pays",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "Tous les pays",
  downloadCsvFile: "Pays en CSV",
  downloadJsonFile: "Pays en JSON",
  aboutUnofficial: "Cet atlas n’est pas une carte officielle et ne fixe pas les frontières.",
  aboutData:
    "Surfaces des pays de cet atlas, en CSV et JSON. Les noms restent en anglais. Les chiffres viennent de Natural Earth 1:50 millions. Les fichiers sont dans le domaine public CC0.",
  aboutUpdated: "Chiffres mis à jour le 1er janvier 2027.",
  aboutSourceLink: "Natural Earth",
  aboutContact: "Questions et corrections :",
  aboutContactLink: "GitHub",
  copyLink: "Copier le lien",
  copyJson: "Copier le JSON",
  downloadCountryJson: "Télécharger le JSON",
  linkCopied: "Lien copié",
  jsonCopied: "JSON copié",
  copyFailed: "Copie impossible",
  noscriptTitle: "Cet atlas a besoin de JavaScript",
  noscriptLead:
    "La carte Equal Earth interactive est dessinée dans le navigateur. Activez JavaScript pour déplacer, zoomer et chercher. Les notes et les cartes murales ci-dessous restent lisibles.",
  noscriptVote:
    "Le vote enregistré du 4 septembre 2026 était de 164 pour, 1 contre (États-Unis) et 6 abstentions (Estonie, Géorgie, Lituanie, Moldavie, Serbie et Ukraine).",
  noscriptData: "Les surfaces des pays sont aussi disponibles en CSV et JSON :",
  countryStaticLead: "Taille réelle sur l’atlas Equal Earth, comparée à Mercator.",
  countryDescRatio:
    "{name} sur cet atlas Equal Earth couvre {area} km². Mercator le dessine {note}. Ouvrez la carte pour comparer les deux tailles.",
  countryDescSame:
    "{name} couvre {area} km² sur cet atlas Equal Earth. Près de l’équateur, Mercator change à peine sa taille.",
  countryDescShort:
    "{name} : surface réelle {area} km² sur la carte Equal Earth, avec une comparaison Mercator et des chiffres à télécharger.",
  faq: [
    {
      name: "Qu’est-ce que la projection Equal Earth ?",
      text: "Equal Earth est une projection cartographique pseudo-cylindrique équivalente. Continents et pays conservent leurs tailles relatives réelles, avec des formes plus familières que Gall–Peters.",
    },
    {
      name: "Pourquoi l’Afrique paraît-elle plus grande que sur Google Maps ?",
      text: "Google Maps utilise la projection de Mercator, qui gonfle les terres près des pôles. L’Afrique est environ 14 fois plus grande que le Groenland. La projection Equal Earth montre cette relation de taille réelle.",
    },
    {
      name: "Les Nations Unies ont-elles remplacé la carte du monde ?",
      text: "Non. En septembre 2026, l’Assemblée générale a adopté Correct the Map, une demande d’utiliser des projections équivalentes telles qu’Equal Earth pour comparer la taille des pays. Le vote était 164 pour, 1 contre (États-Unis) et 6 abstentions (Estonie, Géorgie, Lituanie, Moldavie, Serbie et Ukraine). La résolution n’interdit pas Mercator et ne fixe pas les frontières.",
    },
    {
      name: "Qu’est-ce qu’une projection équivalente ?",
      text: "Une projection équivalente est une carte plane qui conserve la taille relative réelle. Une terre deux fois plus grande sur Terre occupe environ deux fois plus d’espace sur la carte. Mercator n’est pas équivalente. Equal Earth l’est.",
    },
    {
      name: "En quoi Equal Earth diffère-t-elle de Mercator ?",
      text: "Mercator conserve la direction de la boussole et étire les terres près des pôles. Equal Earth est équivalente : les pays gardent leur taille relative réelle, avec des formes continentales plus familières que Gall–Peters. Cet atlas utilise Equal Earth et montre la taille Mercator en superposition de comparaison.",
    },
    {
      name: "Quelle est la taille de l’Afrique par rapport au Groenland ?",
      text: "L’Afrique est environ 14 fois plus grande que le Groenland. Sur une carte web Mercator, ils peuvent paraître similaires parce que Mercator gonfle les terres près des pôles. Equal Earth conserve ce rapport de 14 pour 1.",
    },
    {
      name: "Quelles données cet atlas utilise-t-il ?",
      text: "L’atlas interactif utilise les vecteurs Natural Earth au 1:50 millions. Les cartes murales politiques de Patterson et physiques du BMZ en Equal Earth sont disponibles en téléchargement.",
    },
  ],
};

const PT: AtlasMessages = {
  metaTitle: "Projeção Equal Earth — Atlas mundial em tamanho real",
  metaDescription:
    "Atlas Equal Earth: mapa-múndi em tamanho real, ao contrário de Mercator. Veja a África em tamanho real e pesquise o mapa.",
  ogImageAlt: "Mapa político mundial na projeção Equal Earth com o tamanho real dos países, ao contrário de Mercator",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "Atlas interativo na projeção Equal Earth. Mapa-múndi em tamanho real de áreas iguais, ao contrário de Mercator, além de vetores Natural Earth e mapas de parede para download.",
  jsonLdDatasetDescription:
    "Vetores Natural Earth 1:50 milhões de domínio público usados por este atlas na projeção Equal Earth para um mapa-múndi em tamanho real, incluindo países, lagos, rios e lugares povoados.",
  jsonLdKeywords:
    "Equal Earth, projeção Equal Earth, projeção equivalente, Mercator, projeção de Mercator, mapa-múndi, mapa em tamanho real, atlas interativo, África tamanho real",
  skipToSearch: "Ir para o mapa",
  brandHome: "Início Equal Earth",
  tagline: "Projeção Equal Earth, não Mercator",
  language: "Idioma",
  languageMenu: "Idioma",
  mercatorSize: "Mercator",
  mercatorShort: "Mercator",
  mercatorCompact: "Mercator",
  mercatorOff: "Sem listras",
  mercatorOffShort: "Sem listras",
  mercatorOffCompact: "Ocultas",
  mercatorMenu: "Quando mostrar a distorção Mercator",
  mercatorAria: "Comparação com Mercator",
  mercatorAriaHidden: "Comparação com Mercator desligada",
  compareAlways: "Todos os países",
  compareHover: "Quando eu aponto",
  compareTap: "Quando eu toco",
  compareHide: "Ocultar comparação",
  hintAlways: "As listras coral mostram o tamanho aparente dos países no Mercator.",
  hintHover: "Aponte para um país para ver o tamanho aparente no Mercator.",
  hintTap: "Toque em um país para ver o tamanho aparente no Mercator.",
  hintOff: "Só Equal Earth. As listras Mercator estão ocultas.",
  search: "Buscar",
  searchCountryOrCity: "Busque um país ou uma cidade",
  searchPlaceholder: "Groenlândia, África…",
  searchResults: "Resultados da busca",
  searchEmpty: "Nenhum lugar corresponde a “{query}”. Tente outra grafia, ou percorra o mapa.",
  commandOn: "Ativado",
  commandOff: "Desativado",
  commandAll: "Todos os comandos",
  commandKeys: "Atalhos de uma tecla",
  commandEmpty: "Nenhum comando corresponde a “{query}”.",
  layers: "Camadas",
  closeLayers: "Fechar camadas",
  mapLayers: "Camadas do mapa",
  layerLakes: "Lagos",
  layerRivers: "Rios",
  layerCities: "Cidades",
  layerLabels: "Rótulos",
  layerGraticule: "Grade lat/long",
  layerMore: "Mais camadas",
  moreMapLayers: "Mais camadas do mapa",
  centerMap: "Centralizar mapa",
  about: "Sobre",
  atlasView: "Atlas interativo Equal Earth",
  loading: "Carregando dados Natural Earth…",
  loadError: "Não foi possível carregar o mapa. Tente de novo.",
  canvasFail: "Este navegador não consegue desenhar o mapa. Tente de novo.",
  tryAgain: "Tentar de novo",
  clearSelection: "Limpar seleção",
  zoomIn: "Aproximar",
  zoomOut: "Afastar",
  resetView: "Redefinir vista",
  compareType: "Comparação",
  compareTypeMenu: "Tipo de comparação",
  compareOverlay: "Sobreposição",
  compareMorph: "Transição",
  comparePair: "Lado a lado",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "Passar de Equal Earth para Mercator",
  mapCenter: "Centro do mapa",
  centerAfrica: "África",
  centerAmericas: "Américas",
  centerPacific: "Pacífico",
  centerAfricaTitle: "Centralizar na África",
  centerAmericasTitle: "Centralizar nas Américas",
  centerPacificTitle: "Centralizar no Pacífico",
  legendEqualEarth: "Este mapa: Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "Tamanho aparente no Mercator",
  legendMercatorShort: "Mercator",
  legendLead: "Países preenchidos estão em tamanho real. As listras coral são como aparecem no Mercator.",
  legendLeadCompact: "A terra preenchida é tamanho real. As listras são Mercator.",
  close: "Fechar",
  politicalMap: "Mapa político",
  physicalMap: "Mapa físico",
  aboutTitle: "Um atlas interativo na projeção Equal Earth",
  aboutP1:
    "Este é um atlas interativo. Você pode mover, aproximar e buscar. O mapa usa a projeção Equal Earth, não Mercator.",
  aboutP2:
    "Mercator é o método usual dos mapas da web, de 1569. Estica a terra perto dos polos para manter as direções da bússola retas. Nesses mapas, a Groenlândia parece semelhante em tamanho à África. A África é cerca de 14 vezes maior.",
  aboutP3:
    "Uma projeção de áreas equivalentes é um mapa plano que conserva o tamanho relativo real. Nenhum mapa plano mostra a Terra sem uma troca. Mercator conserva a direção da bússola e perde o tamanho. Gall–Peters conserva o tamanho e estica as formas dos continentes. Equal Earth conserva o tamanho real com formas mais familiares.",
  aboutP4:
    "Em setembro de 2026, a Assembleia Geral da ONU adotou Correct the Map. A resolução é um pedido, não uma lei. Togo e a União Africana lideraram a campanha. Ela pede a escolas, governos e empresas de tecnologia que usem mapas de áreas equivalentes como Equal Earth.",
  aboutVote: "Votação da Assembleia Geral",
  voteInFavor: "A favor",
  voteAgainst: "Contra",
  voteAbstained: "Abstenções",
  voteAgainstWho: "Estados Unidos",
  voteAbstainedWho: "Estônia, Geórgia, Lituânia, Moldávia, Sérvia e Ucrânia",
  aboutP5:
    "Ucrânia e Sérvia disseram apoiar o tamanho real dos continentes. Objetaram a como alguns mapas políticos Equal Earth desenham terras em disputa. A resolução não define fronteiras.",
  aboutVoteRecord: "Votação registrada em 4 de setembro de 2026.",
  aboutVoteLink: "Reportagem da UN News sobre a votação",
  aboutP6:
    "Os países preenchidos são o tamanho real. As listras coral mostram o tamanho aparente no Mercator. Clique em um país para ver os números.",
  aboutP7:
    "O globo são vetores Natural Earth 1:50 milhões desenhados em Equal Earth. Os mapas de parede originais estão disponíveis para download:",
  aboutCredit:
    "Projeção Equal Earth de Šavrič, Patterson e Jenny. Mapa político: Tom Patterson, domínio público. Mapa físico: edição alemã do BMZ com base em Equal Earth / Natural Earth. Este site não usa cookies para contar visitas.",
  versionLocal: "Versão local",
  versionLabel: "Versão",
  equatorBarely: "O Mercator quase não muda o tamanho deste país.",
  compactOutline: "As listras são o tamanho aparente no Mercator.",
  equatorNoOutline: "Perto do equador as duas projeções concordam no tamanho, então não há listras extra.",
  equalEarthTrue: "Equal Earth conserva a área relativa real.",
  wouldAppear: "Esta terra apareceria {note} do que seu tamanho real.",
  equatorAgree: "Perto do equador, Mercator e Equal Earth concordam no tamanho.",
  countryExplainOn: "Equal Earth mostra {name} no tamanho real. O Mercator o desenha {note}.",
  countryExplainOff: "Equal Earth mostra {name} no tamanho real. O Mercator o desenharia {note}.",
  countryExplainSame: "Equal Earth mostra {name} no tamanho real. Perto do equador, o Mercator quase não o altera.",
  looksSmaller: "{n}× menor",
  looksLarger: "{n}× maior",
  trueArea: "Área real",
  looksMercator: "Tamanho aparente no Mercator",
  difference: "Diferença",
  largerMercator: "{n}× maior no Mercator",
  smallerMercator: "{n}× menor no Mercator",
  largerMercatorLabel: "Maior no Mercator",
  smallerMercatorLabel: "Menor no Mercator",
  capital: "Capital",
  city: "Cidade",
  country: "País",
  cityMetaCapital: "capital",
  popMillion: "{n} milhões",
  popThousand: "{n} mil",
  stageAriaAlways:
    "Mapa Equal Earth com contornos de tamanho Mercator. As setas deslocam, Enter seleciona o país no centro, mais e menos aproximam, Escape limpa a seleção ou sai do mapa.",
  stageAriaTap:
    "Mapa Equal Earth. Toque em um país para o tamanho Mercator. As setas deslocam, Enter seleciona o país no centro, mais e menos aproximam, Escape limpa a seleção ou sai do mapa.",
  stageAriaHover:
    "Mapa Equal Earth. Aponte para um país para o tamanho Mercator. As setas deslocam, Enter seleciona o país no centro, mais e menos aproximam, Escape limpa a seleção ou sai do mapa.",
  stageAriaPlain:
    "Mapa mundial Equal Earth. As setas deslocam, Enter seleciona o país no centro, mais e menos aproximam, Escape limpa a seleção ou sai do mapa.",
  stageCenterCountry: "{name} está no centro. Pressione Enter para selecionar.",
  searchKindCountry: "País",
  download: "Baixar",
  downloadMenu: "Baixar dados dos países",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "Todos os países",
  downloadCsvFile: "Países em CSV",
  downloadJsonFile: "Países em JSON",
  aboutUnofficial: "Este atlas não é um mapa oficial e não define fronteiras.",
  aboutData:
    "Áreas dos países deste atlas, em CSV e JSON. Os nomes ficam em inglês. Os números vêm do Natural Earth 1:50 milhões. Os arquivos são domínio público CC0.",
  aboutUpdated: "Números atualizados em 1º de janeiro de 2027.",
  aboutSourceLink: "Natural Earth",
  aboutContact: "Perguntas e correções:",
  aboutContactLink: "GitHub",
  copyLink: "Copiar link",
  copyJson: "Copiar JSON",
  downloadCountryJson: "Baixar JSON",
  linkCopied: "Link copiado",
  jsonCopied: "JSON copiado",
  copyFailed: "Não foi possível copiar",
  noscriptTitle: "Este atlas precisa de JavaScript",
  noscriptLead:
    "O mapa interativo Equal Earth é desenhado no navegador. Ative o JavaScript para deslocar, aproximar e pesquisar. As notas e os mapas de parede abaixo continuam disponíveis.",
  noscriptVote:
    "A votação registrada de 4 de setembro de 2026 foi 164 a favor, 1 contra (Estados Unidos) e 6 abstenções (Estônia, Geórgia, Lituânia, Moldávia, Sérvia e Ucrânia).",
  noscriptData: "As áreas dos países também estão em CSV e JSON:",
  countryStaticLead: "Tamanho real no atlas Equal Earth, comparado com o Mercator.",
  countryDescRatio:
    "{name} neste atlas Equal Earth cobre {area} km². O Mercator o desenha {note}. Abra o mapa para comparar os dois tamanhos.",
  countryDescSame:
    "{name} cobre {area} km² neste atlas Equal Earth. Perto do equador, o Mercator quase não muda o tamanho.",
  countryDescShort:
    "{name}: área real {area} km² no mapa Equal Earth, com comparação de tamanho no Mercator e números para baixar.",
  faq: [
    {
      name: "O que é a projeção Equal Earth?",
      text: "Equal Earth é uma projeção cartográfica pseudocilíndrica equivalente. Continentes e países conservam seus tamanhos relativos reais, com formas mais familiares do que Gall–Peters.",
    },
    {
      name: "Por que a África parece maior do que no Google Maps?",
      text: "O Google Maps usa a projeção de Mercator, que infla a terra perto dos polos. A África é cerca de 14 vezes maior que a Groenlândia. A projeção Equal Earth mostra essa relação de tamanho real.",
    },
    {
      name: "As Nações Unidas substituíram o mapa-múndi?",
      text: "Não. Em setembro de 2026 a Assembleia Geral da ONU adotou Correct the Map, um pedido para usar projeções de áreas equivalentes como Equal Earth ao comparar o tamanho dos países. A votação foi 164 a favor, 1 contra (Estados Unidos) e 6 abstenções (Estônia, Geórgia, Lituânia, Moldávia, Sérvia e Ucrânia). A resolução não proíbe Mercator nem define fronteiras.",
    },
    {
      name: "O que é uma projeção de áreas equivalentes?",
      text: "Uma projeção de áreas equivalentes é um mapa plano que conserva o tamanho relativo real. Terra duas vezes maior na Terra ocupa cerca de duas vezes o espaço no mapa. Mercator não é equivalente. Equal Earth é.",
    },
    {
      name: "Como a Equal Earth difere de Mercator?",
      text: "Mercator conserva a direção da bússola e estica a terra perto dos polos. Equal Earth é equivalente: os países conservam o tamanho relativo real, com formas continentais mais familiares do que Gall–Peters. Este atlas usa Equal Earth e mostra o tamanho Mercator como uma sobreposição de comparação.",
    },
    {
      name: "Qual o tamanho da África em relação à Groenlândia?",
      text: "A África é cerca de 14 vezes maior que a Groenlândia. Num mapa web Mercator elas podem parecer semelhantes porque Mercator infla a terra perto dos polos. Equal Earth mantém essa relação de 14 para 1.",
    },
    {
      name: "Que dados este atlas usa?",
      text: "O atlas interativo usa vetores Natural Earth 1:50 milhões. Os mapas de parede políticos de Patterson e físicos do BMZ em Equal Earth estão disponíveis para download.",
    },
  ],
};

const AR: AtlasMessages = {
  metaTitle: "مسقط Equal Earth — أطلس عالمي تفاعلي بالحجم الحقيقي",
  metaDescription:
    "أطلس تفاعلي بمسقط Equal Earth: خريطة عالم متساوية المساحات بالحجم الحقيقي، بخلاف مركاتور. شاهد الحجم الحقيقي لأفريقيا، ابحث في الخريطة وحمّل خرائط جدارية.",
  ogImageAlt: "خريطة سياسية عالمية بمسقط Equal Earth تُظهر الحجم الحقيقي للدول، بخلاف مركاتور",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "أطلس تفاعلي بمسقط Equal Earth. خريطة عالم متساوية المساحات بالحجم الحقيقي، بخلاف مركاتور، مع متجهات Natural Earth وخرائط جدارية قابلة للتنزيل.",
  jsonLdDatasetDescription:
    "متجهات Natural Earth بمقياس 1:50 مليونًا، مشاع عام، يستخدمها هذا الأطلس بمسقط Equal Earth لرسم خريطة عالم بالحجم الحقيقي، وتشمل الدول والبحيرات والأنهار والأماكن المأهولة.",
  jsonLdKeywords:
    "Equal Earth، مسقط Equal Earth، مسقط متساوي المساحات، مركاتور، مسقط مركاتور، خريطة العالم، خريطة بالحجم الحقيقي، أطلس تفاعلي، أفريقيا الحجم الحقيقي",
  skipToSearch: "تخطي إلى الخريطة",
  brandHome: "الصفحة الرئيسية لـ Equal Earth",
  tagline: "مسقط Equal Earth، وليس مركاتور",
  language: "اللغة",
  languageMenu: "اللغة",
  mercatorSize: "مركاتور",
  mercatorShort: "مركاتور",
  mercatorCompact: "مركاتور",
  mercatorOff: "بدون خطوط",
  mercatorOffShort: "بدون خطوط",
  mercatorOffCompact: "مخفي",
  mercatorMenu: "متى يُعرض تمديد مركاتور",
  mercatorAria: "مقارنة مركاتور",
  mercatorAriaHidden: "مقارنة مركاتور متوقفة",
  compareAlways: "كل البلدان",
  compareHover: "عندما أشير",
  compareTap: "عندما أنقر",
  compareHide: "إخفاء المقارنة",
  hintAlways: "الخطوط المرجانية تُظهر حجم الدول الظاهر على مركاتور.",
  hintHover: "أشر إلى دولة لترى حجمها الظاهر على مركاتور.",
  hintTap: "انقر دولة لترى حجمها الظاهر على مركاتور.",
  hintOff: "Equal Earth فقط. خطوط مركاتور مخفية.",
  search: "بحث",
  searchCountryOrCity: "ابحث عن دولة أو مدينة",
  searchPlaceholder: "غرينلاند، أفريقيا…",
  searchResults: "نتائج البحث",
  searchEmpty: "لا أماكن تطابق «{query}». جرّب كتابة أخرى، أو حرّك الخريطة.",
  commandOn: "مفعّل",
  commandOff: "معطّل",
  commandAll: "كل الأوامر",
  commandKeys: "اختصارات بمفتاح واحد",
  commandEmpty: "لا أمر يطابق «{query}».",
  layers: "الطبقات",
  closeLayers: "إغلاق الطبقات",
  mapLayers: "طبقات الخريطة",
  layerLakes: "البحيرات",
  layerRivers: "الأنهار",
  layerCities: "المدن",
  layerLabels: "التسميات",
  layerGraticule: "شبكة العرض/الطول",
  layerMore: "المزيد من الطبقات",
  moreMapLayers: "طبقات خريطة إضافية",
  centerMap: "توسيط الخريطة",
  about: "حول",
  atlasView: "أطلس Equal Earth التفاعلي",
  loading: "جارٍ تحميل بيانات Natural Earth…",
  loadError: "تعذّر تحميل بيانات الخريطة. حاول مرة أخرى.",
  canvasFail: "لا يستطيع هذا المتصفح رسم الخريطة. حاول مرة أخرى.",
  tryAgain: "إعادة المحاولة",
  clearSelection: "إلغاء التحديد",
  zoomIn: "تكبير",
  zoomOut: "تصغير",
  resetView: "إعادة ضبط العرض",
  compareType: "مقارنة",
  compareTypeMenu: "نوع المقارنة",
  compareOverlay: "تراكب",
  compareMorph: "تحوّل",
  comparePair: "جنبًا إلى جنب",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "الانتقال من Equal Earth نحو Mercator",
  mapCenter: "مركز الخريطة",
  centerAfrica: "أفريقيا",
  centerAmericas: "الأمريكتان",
  centerPacific: "الهادئ",
  centerAfricaTitle: "توسيط على أفريقيا",
  centerAmericasTitle: "توسيط على الأمريكتين",
  centerPacificTitle: "توسيط على المحيط الهادئ",
  legendEqualEarth: "هذه الخريطة: Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "هكذا تبدو على مركاتور",
  legendMercatorShort: "مركاتور",
  legendLead: "البلدان المملوءة بحجمها الحقيقي. الخطوط المرجانية هي شكلها على مركاتور.",
  legendLeadCompact: "الأرض المملوءة بالحجم الحقيقي. الخطوط المرجانية مركاتور.",
  close: "إغلاق",
  politicalMap: "الخريطة السياسية",
  physicalMap: "الخريطة الطبيعية",
  aboutTitle: "أطلس تفاعلي بمسقط Equal Earth",
  aboutP1: "هذا أطلس تفاعلي. يمكنك التحريك والتكبير والبحث. الخريطة تستخدم مسقط Equal Earth، وليس مركاتور.",
  aboutP2:
    "مركاتور هو أسلوب خرائط الويب المعتاد منذ 1569. يمدّ الأرض قرب القطبين كي تبقى اتجاهات البوصلة مستقيمة. تبدو غرينلاند بحجم مشابه لأفريقيا على تلك الخرائط. أفريقيا أكبر بنحو 14 مرة.",
  aboutP3:
    "المسقط متساوي المساحات خريطة مسطحة تحفظ الحجم النسبي الحقيقي. لا خريطة مسطحة تعرض الأرض دون مقايضة. مركاتور يحفظ اتجاه البوصلة ويخسر الحجم. غال–بيترز يحفظ الحجم ويمدّ أشكال القارات. Equal Earth يحفظ الحجم الحقيقي بأشكال أكثر ألفة.",
  aboutP4:
    "في سبتمبر 2026 اعتمدت الجمعية العامة للأمم المتحدة Correct the Map. القرار طلب وليس قانوناً. قادت توغو والاتحاد الأفريقي الحملة. يطلب من المدارس والحكومات وشركات التقنية استخدام خرائط متساوية المساحات مثل Equal Earth.",
  aboutVote: "تصويت الجمعية العامة",
  voteInFavor: "مؤيد",
  voteAgainst: "معارض",
  voteAbstained: "ممتنع",
  voteAgainstWho: "الولايات المتحدة",
  voteAbstainedWho: "إستونيا وجورجيا وليتوانيا ومولدوفا وصربيا وأوكرانيا",
  aboutP5:
    "قالت أوكرانيا وصربيا إنهما تدعم حجم القارات الحقيقي. اعترضتا على كيفية رسم بعض الخرائط السياسية Equal Earth للأراضي المتنازع عليها. القرار لا يحدّد الحدود.",
  aboutVoteRecord: "تصويت مسجّل في 4 سبتمبر 2026.",
  aboutVoteLink: "تقرير UN News عن التصويت",
  aboutP6: "البلدان المعبأة بالحجم الحقيقي. الخطوط المرجانية تُظهر حجمها الظاهر على مركاتور. انقر دولة لرؤية الأرقام.",
  aboutP7:
    "الكرة متجهات Natural Earth بمقياس 1:50 مليوناً مرسومة بـ Equal Earth. الخرائط الجدارية الأصلية متاحة للتنزيل:",
  aboutCredit:
    "مسقط Equal Earth لـ Šavrič وPatterson وJenny. الخريطة السياسية: Tom Patterson، ملك عام. الخريطة الطبيعية: طبعة BMZ الألمانية استناداً إلى Equal Earth / Natural Earth. هذا الموقع لا يستخدم ملفات تعريف الارتباط لعدّ الزيارات.",
  versionLocal: "إصدار محلي",
  versionLabel: "الإصدار",
  equatorBarely: "مركاتور لا يكاد يغيّر حجم هذه الدولة.",
  compactOutline: "الخطوط المرجانية هي حجمها الظاهري على مركاتور.",
  equatorNoOutline: "قرب خط الاستواء يتفق المسقطان على الحجم، لذلك لا توجد خطوط إضافية.",
  equalEarthTrue: "Equal Earth يحفظ المساحة النسبية الحقيقية.",
  wouldAppear: "ستظهر هذه الأرض {note} من حجمها الحقيقي.",
  equatorAgree: "قرب خط الاستواء يتفق مركاتور وEqual Earth على الحجم.",
  countryExplainOn: "Equal Earth يعرض {name} بحجمه الحقيقي. مركاتور يرسمه {note}.",
  countryExplainOff: "Equal Earth يعرض {name} بحجمه الحقيقي. مركاتور سيرسمه {note}.",
  countryExplainSame: "Equal Earth يعرض {name} بحجمه الحقيقي. قرب خط الاستواء، مركاتور لا يكاد يغيّره.",
  looksSmaller: "أصغر بمقدار {n} مرة",
  looksLarger: "أكبر بمقدار {n} مرة",
  trueArea: "المساحة الحقيقية",
  looksMercator: "هكذا تبدو على مركاتور",
  difference: "الفرق",
  largerMercator: "أكبر بـ {n}× في مركاتور",
  smallerMercator: "أصغر بـ {n}× في مركاتور",
  largerMercatorLabel: "أكبر في مركاتور",
  smallerMercatorLabel: "أصغر في مركاتور",
  capital: "عاصمة",
  city: "مدينة",
  country: "دولة",
  cityMetaCapital: "عاصمة",
  popMillion: "{n} مليون",
  popThousand: "{n} ألف",
  stageAriaAlways:
    "خريطة Equal Earth مع خطوط حجم مركاتور. الأسهم تحرّك، Enter يختار الدولة في الوسط، زائد وناقص للتكبير، Escape يلغي التحديد أو يغادر الخريطة.",
  stageAriaTap:
    "خريطة Equal Earth. انقر دولة لحجم مركاتور. الأسهم تحرّك، Enter يختار الدولة في الوسط، زائد وناقص للتكبير، Escape يلغي التحديد أو يغادر الخريطة.",
  stageAriaHover:
    "خريطة Equal Earth. مرّر على دولة لحجم مركاتور. الأسهم تحرّك، Enter يختار الدولة في الوسط، زائد وناقص للتكبير، Escape يلغي التحديد أو يغادر الخريطة.",
  stageAriaPlain:
    "خريطة العالم Equal Earth. الأسهم تحرّك، Enter يختار الدولة في الوسط، زائد وناقص للتكبير، Escape يلغي التحديد أو يغادر الخريطة.",
  stageCenterCountry: "{name} في الوسط. اضغط Enter لاختياره.",
  searchKindCountry: "دولة",
  download: "تنزيل",
  downloadMenu: "تنزيل بيانات الدول",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "كل الدول",
  downloadCsvFile: "الدول بصيغة CSV",
  downloadJsonFile: "الدول بصيغة JSON",
  aboutUnofficial: "هذا الأطلس ليس خريطة رسمية ولا يحدّد الحدود.",
  aboutData:
    "مساحات الدول في هذا الأطلس بصيغتي CSV وJSON. تبقى الأسماء بالإنجليزية. الأرقام من Natural Earth بمقياس 1:50 مليون. الملفات ملك عام برخصة CC0.",
  aboutUpdated: "حُدّثت الأرقام في 1 يناير 2027.",
  aboutSourceLink: "Natural Earth",
  aboutContact: "أسئلة وتصحيحات:",
  aboutContactLink: "GitHub",
  copyLink: "نسخ الرابط",
  copyJson: "نسخ JSON",
  downloadCountryJson: "تنزيل JSON",
  linkCopied: "تم نسخ الرابط",
  jsonCopied: "تم نسخ JSON",
  copyFailed: "تعذّر النسخ",
  noscriptTitle: "هذا الأطلس يحتاج إلى JavaScript",
  noscriptLead:
    "تُرسم خريطة Equal Earth التفاعلية في المتصفح. فعّل JavaScript للتحريك والتكبير والبحث. الملاحظات وخرائط الجدار أدناه تبقى متاحة.",
  noscriptVote:
    "كان التصويت المسجّل في 4 سبتمبر 2026: 164 مع القرار، و1 ضد (الولايات المتحدة)، و6 امتناع (إستونيا وجورجيا وليتوانيا ومولدوفا وصربيا وأوكرانيا).",
  noscriptData: "مساحات الدول متاحة أيضاً بصيغتي CSV وJSON:",
  countryStaticLead: "الحجم الحقيقي في أطلس Equal Earth، مقارنة بمركاتور.",
  countryDescRatio:
    "{name} في أطلس Equal Earth هذا تغطي {area} كم². يرسمها مركاتور {note}. افتح الخريطة لمقارنة الحجمين.",
  countryDescSame: "{name} تغطي {area} كم² في أطلس Equal Earth هذا. قرب خط الاستواء، مركاتور لا يكاد يغيّر حجمها.",
  countryDescShort: "{name}: المساحة الحقيقية {area} كم² على خريطة Equal Earth، مع مقارنة حجم مركاتور وأرقام للتنزيل.",
  faq: [
    {
      name: "ما مسقط Equal Earth؟",
      text: "Equal Earth مسقط خرائط أسطواني زائف متساوي المساحات. تحتفظ القارات والدول بأحجامها النسبية الحقيقية، بأشكال أكثر ألفة من غال–بيترز.",
    },
    {
      name: "لماذا تبدو أفريقيا أكبر مما في خرائط Google؟",
      text: "خرائط Google تستخدم مسقط مركاتور الذي يضخّم الأرض قرب القطبين. أفريقيا أكبر من غرينلاند بنحو 14 مرة. مسقط Equal Earth يُظهر علاقة الحجم الحقيقية تلك.",
    },
    {
      name: "هل استبدلت الأمم المتحدة خريطة العالم؟",
      text: "لا. في سبتمبر 2026 اعتمدت الجمعية العامة Correct the Map، طلباً باستخدام مساقط متساوية المساحات مثل Equal Earth عند مقارنة حجم الدول. كان التصويت 164 مؤيداً، و1 معارضاً (الولايات المتحدة)، و6 ممتنعين (إستونيا وجورجيا وليتوانيا ومولدوفا وصربيا وأوكرانيا). القرار لا يحظر مركاتور ولا يحدّد الحدود.",
    },
    {
      name: "ما المسقط متساوي المساحات؟",
      text: "المسقط متساوي المساحات خريطة مسطحة تحفظ الحجم النسبي الحقيقي. الأرض الأكبر مرتين على الكرة تأخذ نحو ضعف المساحة على الخريطة. مركاتور ليس متساوي المساحات. Equal Earth كذلك.",
    },
    {
      name: "كيف يختلف Equal Earth عن مركاتور؟",
      text: "مركاتور يحفظ اتجاه البوصلة ويمدّ الأرض قرب القطبين. Equal Earth متساوي المساحات: تحتفظ الدول بالحجم النسبي الحقيقي، بأشكال قارية أكثر ألفة من غال–بيترز. يستخدم هذا الأطلس Equal Earth ويعرض حجم مركاتور كطبقة مقارنة.",
    },
    {
      name: "كم تبلغ أفريقيا مقارنة بغرينلاند؟",
      text: "أفريقيا أكبر من غرينلاند بنحو 14 مرة. على خريطة ويب مركاتور قد تبدوان متشابهتين لأن مركاتور يضخّم الأرض قرب القطبين. Equal Earth يحفظ علاقة 14 إلى 1.",
    },
    {
      name: "ما البيانات التي يستخدمها هذا الأطلس؟",
      text: "يستخدم الأطلس التفاعلي متجهات Natural Earth بمقياس 1:50 مليوناً. خرائط Patterson السياسية وBMZ الطبيعية بمسقط Equal Earth متاحة للتنزيل.",
    },
  ],
};

const ZH: AtlasMessages = {
  metaTitle: "Equal Earth 投影 — 真实面积互动世界地图集",
  metaDescription:
    "Equal Earth 投影互动地图集：这是等积真实面积世界地图，国家大小不同于墨卡托投影。查看非洲的真实大小，搜索国家和城市，比较各国面积，并下载政治墙图与自然墙图。适合对照常见的墨卡托世界地图，看清陆地的真实比例差异。",
  ogImageAlt: "Equal Earth 投影政治世界地图，国家面积真实，不同于墨卡托",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "Equal Earth 投影互动地图集。等积真实面积世界地图，不同于墨卡托，并含 Natural Earth 矢量与可下载墙图。",
  jsonLdDatasetDescription:
    "本 Equal Earth 投影地图集所用的公有领域 Natural Earth 1:5000万矢量，用于绘制等积真实面积世界地图，包括国家、湖泊、河流和居民点。",
  jsonLdKeywords:
    "Equal Earth, Equal Earth 投影, 等积投影, 墨卡托, 墨卡托投影, 世界地图, 真实面积地图, 互动地图集, 非洲真实面积",
  skipToSearch: "跳到地图",
  brandHome: "Equal Earth 首页",
  tagline: "Equal Earth 投影，而非墨卡托",
  language: "语言",
  languageMenu: "语言",
  mercatorSize: "墨卡托",
  mercatorShort: "墨卡托",
  mercatorCompact: "墨卡托",
  mercatorOff: "条纹已关",
  mercatorOffShort: "条纹已关",
  mercatorOffCompact: "已关",
  mercatorMenu: "何时显示墨卡托拉伸",
  mercatorAria: "墨卡托对照",
  mercatorAriaHidden: "墨卡托对照已关闭",
  compareAlways: "每个国家",
  compareHover: "当我指向时",
  compareTap: "当我点按时",
  compareHide: "隐藏对照",
  hintAlways: "珊瑚色条纹显示各国在墨卡托上显得有多大。",
  hintHover: "指向一个国家即可看到其墨卡托表观大小。",
  hintTap: "点按一个国家即可看到其墨卡托表观大小。",
  hintOff: "仅 Equal Earth。墨卡托条纹已隐藏。",
  search: "搜索",
  searchCountryOrCity: "搜索国家或城市",
  searchPlaceholder: "格陵兰、非洲…",
  searchResults: "搜索结果",
  searchEmpty: "没有地点匹配“{query}”。试试别的拼写，或拖动地图。",
  commandOn: "已开启",
  commandOff: "已关闭",
  commandAll: "所有命令",
  commandKeys: "单键快捷键",
  commandEmpty: "没有命令匹配“{query}”。",
  layers: "图层",
  closeLayers: "关闭图层",
  mapLayers: "地图图层",
  layerLakes: "湖泊",
  layerRivers: "河流",
  layerCities: "城市",
  layerLabels: "标注",
  layerGraticule: "经纬网格",
  layerMore: "更多图层",
  moreMapLayers: "更多地图图层",
  centerMap: "居中地图",
  about: "关于",
  atlasView: "互动 Equal Earth 地图集",
  loading: "正在加载 Natural Earth 数据…",
  loadError: "无法加载地图数据。请重试。",
  canvasFail: "此浏览器无法绘制地图。请重试。",
  tryAgain: "重试",
  clearSelection: "清除选择",
  zoomIn: "放大",
  zoomOut: "缩小",
  resetView: "重置视图",
  compareType: "比较",
  compareTypeMenu: "比较方式",
  compareOverlay: "叠加",
  compareMorph: "渐变",
  comparePair: "并排",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "从 Equal Earth 过渡到 Mercator",
  mapCenter: "地图中心",
  centerAfrica: "非洲",
  centerAmericas: "美洲",
  centerPacific: "太平洋",
  centerAfricaTitle: "以非洲为中心",
  centerAmericasTitle: "以美洲为中心",
  centerPacificTitle: "以太平洋为中心",
  legendEqualEarth: "本地图：Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "在墨卡托上显得这么大",
  legendMercatorShort: "墨卡托",
  legendLead: "填色国家是真实面积。珊瑚色条纹是它们在墨卡托上的样子。",
  legendLeadCompact: "填色陆地是真实面积。条纹是墨卡托。",
  close: "关闭",
  politicalMap: "政治地图",
  physicalMap: "自然地图",
  aboutTitle: "互动 Equal Earth 投影地图集",
  aboutP1: "这是一份互动地图集。你可以平移、缩放和搜索。地图使用 Equal Earth 投影，而非墨卡托。",
  aboutP2:
    "墨卡托是 1569 年以来常见的网络地图方法。它拉伸近极地的陆地，以保持罗盘方向为直线。在那些地图上，格陵兰看起来与非洲差不多大。非洲实际大约大 14 倍。",
  aboutP3:
    "等积投影是保持真实相对面积的平面地图。任何平面地图展示地球都有取舍。墨卡托保留罗盘方向、失去面积。高尔–彼得斯保留面积、拉伸大陆形状。Equal Earth 保留真实面积，大陆形状更熟悉。",
  aboutP4:
    "2026 年 9 月，联合国大会通过 Correct the Map。该决议是请求，不是法律。多哥与非洲联盟主导这场运动。它请学校、政府和科技公司在比较国家面积时使用 Equal Earth 等等积地图。",
  aboutVote: "大会投票",
  voteInFavor: "赞成",
  voteAgainst: "反对",
  voteAbstained: "弃权",
  voteAgainstWho: "美国",
  voteAbstainedWho: "爱沙尼亚、格鲁吉亚、立陶宛、摩尔多瓦、塞尔维亚和乌克兰",
  aboutP5:
    "乌克兰和塞尔维亚表示支持大陆的真实面积。他们反对某些 Equal Earth 政治地图绘制争议土地的方式。该决议不划定边界。",
  aboutVoteRecord: "记录表决于 2026 年 9 月 4 日。",
  aboutVoteLink: "联合国新闻关于此次投票的报道",
  aboutP6: "填色国家是真实面积。珊瑚色条纹显示它们在墨卡托上显得有多大。点击国家可看数字。",
  aboutP7: "地球是以 Equal Earth 绘制的 Natural Earth 1:5000 万矢量。原始墙图可下载：",
  aboutCredit:
    "Equal Earth 投影：Šavrič、Patterson 与 Jenny。政治地图：Tom Patterson，公有领域。自然地图：BMZ 德文版，基于 Equal Earth / Natural Earth。本站不以 cookie 统计访问。",
  versionLocal: "本地版本",
  versionLabel: "版本",
  equatorBarely: "墨卡托几乎不改变这个国家的大小。",
  compactOutline: "条纹是它在墨卡托上看起来有多大。",
  equatorNoOutline: "靠近赤道时两种投影的面积接近，因此没有额外条纹。",
  equalEarthTrue: "Equal Earth 保持相对面积真实。",
  wouldAppear: "这片土地会显得比真实面积{note}。",
  equatorAgree: "靠近赤道时，墨卡托与 Equal Earth 的面积一致。",
  countryExplainOn: "Equal Earth 按真实面积显示 {name}。墨卡托把它画成{note}。",
  countryExplainOff: "Equal Earth 按真实面积显示 {name}。墨卡托会把它画成{note}。",
  countryExplainSame: "Equal Earth 按真实面积显示 {name}。靠近赤道时，墨卡托几乎不改变它。",
  looksSmaller: "小 {n}×",
  looksLarger: "大 {n}×",
  trueArea: "真实面积",
  looksMercator: "在墨卡托上显得这么大",
  difference: "差异",
  largerMercator: "在墨卡托上大 {n}×",
  smallerMercator: "在墨卡托上小 {n}×",
  largerMercatorLabel: "在墨卡托上更大",
  smallerMercatorLabel: "在墨卡托上更小",
  capital: "首都",
  city: "城市",
  country: "国家",
  cityMetaCapital: "首都",
  popMillion: "{n} 百万",
  popThousand: "{n} 千",
  stageAriaAlways:
    "带墨卡托大小轮廓的 Equal Earth 地图。方向键平移，Enter 选择中心国家，加减号缩放，Escape 清除选择或离开地图。",
  stageAriaTap:
    "Equal Earth 地图。点按国家查看墨卡托大小。方向键平移，Enter 选择中心国家，加减号缩放，Escape 清除选择或离开地图。",
  stageAriaHover:
    "Equal Earth 地图。悬停国家查看墨卡托大小。方向键平移，Enter 选择中心国家，加减号缩放，Escape 清除选择或离开地图。",
  stageAriaPlain: "Equal Earth 世界地图。方向键平移，Enter 选择中心国家，加减号缩放，Escape 清除选择或离开地图。",
  stageCenterCountry: "{name} 在中心。按 Enter 选择。",
  searchKindCountry: "国家",
  download: "下载",
  downloadMenu: "下载国家数据",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "全部国家",
  downloadCsvFile: "国家 CSV",
  downloadJsonFile: "国家 JSON",
  aboutUnofficial: "本图集不是官方地图，也不划定边界。",
  aboutData:
    "本图集中的国家面积，提供 CSV 和 JSON。名称保持英文。数字来自 Natural Earth 1:50 million。文件为 CC0 公有领域。",
  aboutUpdated: "数字更新于 2027 年 1 月 1 日。",
  aboutSourceLink: "Natural Earth",
  aboutContact: "问题和更正：",
  aboutContactLink: "GitHub",
  copyLink: "复制链接",
  copyJson: "复制 JSON",
  downloadCountryJson: "下载 JSON",
  linkCopied: "已复制链接",
  jsonCopied: "已复制 JSON",
  copyFailed: "无法复制",
  noscriptTitle: "本地图集需要 JavaScript",
  noscriptLead: "互动 Equal Earth 地图在浏览器中绘制。请打开 JavaScript 以平移、缩放和搜索。下方说明和墙图仍可阅读。",
  noscriptVote:
    "2026年9月4日的记录表决为：164票赞成，1票反对（美国），6票弃权（爱沙尼亚、格鲁吉亚、立陶宛、摩尔多瓦、塞尔维亚和乌克兰）。",
  noscriptData: "国家面积也可下载为 CSV 和 JSON：",
  countryStaticLead: "Equal Earth 图集上的真实面积，并与墨卡托对照。",
  countryDescRatio:
    "{name} 在这张 Equal Earth 地图集上的真实面积为 {area} 平方公里。墨卡托把它画成{note}。打开地图比较两种大小，并下载该国的面积数字。",
  countryDescSame:
    "{name} 在这张 Equal Earth 地图集上的面积为 {area} 平方公里。靠近赤道时，墨卡托几乎不改变它的大小。可打开地图查看并下载数字。",
  countryDescShort:
    "{name}：Equal Earth 地图上的真实面积 {area} 平方公里，并附墨卡托大小对照、可下载数字，以及与常见世界地图的比较。",
  faq: [
    {
      name: "什么是 Equal Earth 投影？",
      text: "Equal Earth 是等积伪圆柱地图投影。大陆和国家保持真实相对面积，形状比高尔–彼得斯更熟悉。",
    },
    {
      name: "为什么非洲看起来比谷歌地图上更大？",
      text: "谷歌地图使用墨卡托投影，会放大近极地陆地。非洲大约比格陵兰大 14 倍。Equal Earth 投影显示这一真实面积关系。",
    },
    {
      name: "联合国是否更换了世界地图？",
      text: "没有。2026 年 9 月联合国大会通过 Correct the Map，请求在比较国家面积时使用 Equal Earth 等等积投影。投票为 164 票赞成、1 票反对（美国）、6 票弃权（爱沙尼亚、格鲁吉亚、立陶宛、摩尔多瓦、塞尔维亚和乌克兰）。决议并不禁止墨卡托，也不划定边界。",
    },
    {
      name: "什么是等积投影？",
      text: "等积投影是保持真实相对面积的平面地图。地球上大一倍的陆地在地图上大约占两倍空间。墨卡托不是等积投影。Equal Earth 是。",
    },
    {
      name: "Equal Earth 与墨卡托有何不同？",
      text: "墨卡托保持罗盘方向并拉伸近极地陆地。Equal Earth 是等积投影：国家保持真实相对面积，大陆形状比高尔–彼得斯更熟悉。本图集使用 Equal Earth，并以叠加层显示墨卡托大小作为对照。",
    },
    {
      name: "非洲相对格陵兰有多大？",
      text: "非洲大约比格陵兰大 14 倍。在墨卡托网络地图上它们可能看起来差不多大，因为墨卡托放大近极地陆地。Equal Earth 保持这一 14 比 1 的关系。",
    },
    {
      name: "本图集使用什么数据？",
      text: "互动地图集使用 Natural Earth 1:5000 万矢量。Patterson 政治墙图与 BMZ 自然 Equal Earth 墙图可供下载。",
    },
  ],
};

const RU: AtlasMessages = {
  metaTitle: "Проекция Equal Earth — интерактивный атлас истинного размера",
  metaDescription:
    "Атлас Equal Earth: равновеликая карта мира, в отличие от Меркатора. Смотрите истинный размер Африки и ищите страны.",
  ogImageAlt: "Политическая карта мира в проекции Equal Earth с истинными размерами стран, в отличие от Меркатора",
  selectedTitle: "{name} — Equal Earth Map",
  jsonLdAppDescription:
    "Интерактивный атлас в проекции Equal Earth. Равновеликая карта мира истинного размера, в отличие от Меркатора, плюс векторы Natural Earth и настенные карты для скачивания.",
  jsonLdDatasetDescription:
    "Общедоступные векторы Natural Earth масштаба 1:50 млн, которые этот атлас в проекции Equal Earth использует для равновеликой карты мира истинного размера, включая страны, озёра, реки и населённые пункты.",
  jsonLdKeywords:
    "Equal Earth, проекция Equal Earth, равновеликая проекция, Меркатор, проекция Меркатора, карта мира, карта истинного размера, интерактивный атлас, Африка истинный размер",
  skipToSearch: "Перейти к карте",
  brandHome: "Главная Equal Earth",
  tagline: "Проекция Equal Earth, не Меркатор",
  language: "Язык",
  languageMenu: "Язык",
  mercatorSize: "Меркатор",
  mercatorShort: "Меркатор",
  mercatorCompact: "Меркатор",
  mercatorOff: "Без штриховки",
  mercatorOffShort: "Без штриховки",
  mercatorOffCompact: "Выкл",
  mercatorMenu: "Когда показывать растяжение Меркатора",
  mercatorAria: "Сравнение с Меркатором",
  mercatorAriaHidden: "Сравнение с Меркатором выключено",
  compareAlways: "Каждая страна",
  compareHover: "Когда навожу",
  compareTap: "Когда нажимаю",
  compareHide: "Скрыть сравнение",
  hintAlways: "Коралловая штриховка показывает, насколько большими страны выглядят на Меркаторе.",
  hintHover: "Наведите на страну, чтобы увидеть её кажущийся размер на Меркаторе.",
  hintTap: "Нажмите страну, чтобы увидеть её кажущийся размер на Меркаторе.",
  hintOff: "Только Equal Earth. Штриховка Меркатора скрыта.",
  search: "Поиск",
  searchCountryOrCity: "Найти страну или город",
  searchPlaceholder: "Гренландия, Африка…",
  searchResults: "Результаты поиска",
  searchEmpty: "Нет мест по запросу «{query}». Попробуйте другое написание или сдвиньте карту.",
  commandOn: "Включено",
  commandOff: "Выключено",
  commandAll: "Все команды",
  commandKeys: "Горячие клавиши",
  commandEmpty: "Нет команд по запросу «{query}».",
  layers: "Слои",
  closeLayers: "Закрыть слои",
  mapLayers: "Слои карты",
  layerLakes: "Озёра",
  layerRivers: "Реки",
  layerCities: "Города",
  layerLabels: "Подписи",
  layerGraticule: "Сетка широт/долгот",
  layerMore: "Ещё слои",
  moreMapLayers: "Другие слои карты",
  centerMap: "Центрировать карту",
  about: "О проекте",
  atlasView: "Интерактивный атлас Equal Earth",
  loading: "Загрузка данных Natural Earth…",
  loadError: "Не удалось загрузить карту. Попробуйте ещё раз.",
  canvasFail: "Этот браузер не может нарисовать карту. Попробуйте ещё раз.",
  tryAgain: "Повторить",
  clearSelection: "Снять выбор",
  zoomIn: "Приблизить",
  zoomOut: "Отдалить",
  resetView: "Сбросить вид",
  compareType: "Сравнение",
  compareTypeMenu: "Тип сравнения",
  compareOverlay: "Наложение",
  compareMorph: "Переход",
  comparePair: "Рядом",
  morphEqualEarth: "Equal Earth",
  morphMercator: "Mercator",
  morphAria: "Переход от Equal Earth к Mercator",
  mapCenter: "Центр карты",
  centerAfrica: "Африка",
  centerAmericas: "Америки",
  centerPacific: "Тихий океан",
  centerAfricaTitle: "Центрировать на Африке",
  centerAmericasTitle: "Центрировать на Америках",
  centerPacificTitle: "Центрировать на Тихом океане",
  legendEqualEarth: "Эта карта: Equal Earth",
  legendEqualEarthShort: "Equal Earth",
  legendMercator: "Так выглядит на Меркаторе",
  legendMercatorShort: "Меркатор",
  legendLead: "Заливка стран — истинный размер. Коралловая штриховка — как на Меркаторе.",
  legendLeadCompact: "Заливка суши — истинный размер. Штриховка — Меркатор.",
  close: "Закрыть",
  politicalMap: "Политическая карта",
  physicalMap: "Физическая карта",
  aboutTitle: "Интерактивный атлас в проекции Equal Earth",
  aboutP1:
    "Это интерактивный атлас. Можно сдвигать, масштабировать и искать. Карта использует проекцию Equal Earth, не Меркатор.",
  aboutP2:
    "Меркатор — обычный метод веб-карт с 1569 года. Он растягивает сушу у полюсов, чтобы направления компаса оставались прямыми. На таких картах Гренландия кажется сопоставимой с Африкой. Африка примерно в 14 раз больше.",
  aboutP3:
    "Равновеликая проекция — плоская карта, сохраняющая истинный относительный размер. Никакая плоская карта не показывает Землю без компромисса. Меркатор сохраняет направление компаса и теряет размер. Галл–Петерс сохраняет размер и растягивает очертания материков. Equal Earth сохраняет истинный размер со более знакомыми формами.",
  aboutP4:
    "В сентябре 2026 года Генеральная Ассамблея ООН приняла Correct the Map. Резолюция — просьба, а не закон. Того и Африканский союз возглавили кампанию. Она просит школы, правительства и технологические компании использовать равновеликие карты, такие как Equal Earth.",
  aboutVote: "Голосование Генеральной Ассамблеи",
  voteInFavor: "За",
  voteAgainst: "Против",
  voteAbstained: "Воздержались",
  voteAgainstWho: "Соединённые Штаты",
  voteAbstainedWho: "Эстония, Грузия, Литва, Молдова, Сербия и Украина",
  aboutP5:
    "Украина и Сербия заявили, что поддерживают истинный размер материков. Они возразили против того, как некоторые политические карты Equal Earth рисуют спорные земли. Резолюция не устанавливает границ.",
  aboutVoteRecord: "Зарегистрированное голосование 4 сентября 2026 года.",
  aboutVoteLink: "Репортаж UN News о голосовании",
  aboutP6:
    "Заливка стран — истинный размер. Коралловая штриховка показывает, насколько крупными они выглядят на Меркаторе. Нажмите страну, чтобы увидеть числа.",
  aboutP7:
    "Глобус — векторы Natural Earth 1:50 миллионов, нарисованные в Equal Earth. Оригинальные настенные карты доступны для скачивания:",
  aboutCredit:
    "Проекция Equal Earth: Šavrič, Patterson и Jenny. Политическая карта: Tom Patterson, общественное достояние. Физическая карта: немецкое издание BMZ на основе Equal Earth / Natural Earth. Этот сайт не использует cookie для подсчёта посещений.",
  versionLocal: "Локальная версия",
  versionLabel: "Версия",
  equatorBarely: "Меркатор почти не меняет размер этой страны.",
  compactOutline: "Штриховка — насколько большой она выглядит на Меркаторе.",
  equatorNoOutline: "У экватора проекции близко сходятся по размеру, поэтому дополнительной штриховки нет.",
  equalEarthTrue: "Equal Earth сохраняет истинную относительную площадь.",
  wouldAppear: "Эта земля выглядела бы {note} своего истинного размера.",
  equatorAgree: "У экватора Меркатор и Equal Earth согласны по размеру.",
  countryExplainOn: "Equal Earth показывает {name} в истинном размере. Меркатор рисует эту страну {note}.",
  countryExplainOff: "Equal Earth показывает {name} в истинном размере. Меркатор нарисовал бы эту страну {note}.",
  countryExplainSame: "Equal Earth показывает {name} в истинном размере. У экватора Меркатор почти не меняет её.",
  looksSmaller: "в {n}× меньше",
  looksLarger: "в {n}× больше",
  trueArea: "Истинная площадь",
  looksMercator: "Так выглядит на Меркаторе",
  difference: "Разница",
  largerMercator: "в {n}× больше на Меркаторе",
  smallerMercator: "в {n}× меньше на Меркаторе",
  largerMercatorLabel: "Больше на Меркаторе",
  smallerMercatorLabel: "Меньше на Меркаторе",
  capital: "Столица",
  city: "Город",
  country: "Страна",
  cityMetaCapital: "столица",
  popMillion: "{n} млн",
  popThousand: "{n} тыс.",
  stageAriaAlways:
    "Карта Equal Earth с контурами размера Меркатора. Стрелки двигают, Enter выбирает страну в центре, плюс и минус масштабируют, Escape снимает выбор или покидает карту.",
  stageAriaTap:
    "Карта Equal Earth. Нажмите страну для размера Меркатора. Стрелки двигают, Enter выбирает страну в центре, плюс и минус масштабируют, Escape снимает выбор или покидает карту.",
  stageAriaHover:
    "Карта Equal Earth. Наведите на страну для размера Меркатора. Стрелки двигают, Enter выбирает страну в центре, плюс и минус масштабируют, Escape снимает выбор или покидает карту.",
  stageAriaPlain:
    "Карта мира Equal Earth. Стрелки двигают, Enter выбирает страну в центре, плюс и минус масштабируют, Escape снимает выбор или покидает карту.",
  stageCenterCountry: "{name} в центре. Нажмите Enter, чтобы выбрать.",
  searchKindCountry: "Страна",
  download: "Скачать",
  downloadMenu: "Скачать данные о странах",
  downloadCsv: "CSV",
  downloadJson: "JSON",
  downloadCountries: "Все страны",
  downloadCsvFile: "Страны в CSV",
  downloadJsonFile: "Страны в JSON",
  aboutUnofficial: "Этот атлас не официальная карта и не устанавливает границы.",
  aboutData:
    "Площади стран этого атласа в CSV и JSON. Названия остаются на английском. Цифры взяты из Natural Earth 1:50 млн. Файлы — общественное достояние CC0.",
  aboutUpdated: "Цифры обновлены 1 января 2027 года.",
  aboutSourceLink: "Natural Earth",
  aboutContact: "Вопросы и исправления:",
  aboutContactLink: "GitHub",
  copyLink: "Скопировать ссылку",
  copyJson: "Скопировать JSON",
  downloadCountryJson: "Скачать JSON",
  linkCopied: "Ссылка скопирована",
  jsonCopied: "JSON скопирован",
  copyFailed: "Не удалось скопировать",
  noscriptTitle: "Этому атласу нужен JavaScript",
  noscriptLead:
    "Интерактивная карта Equal Earth рисуется в браузере. Включите JavaScript, чтобы двигать, масштабировать и искать. Заметки и настенные карты ниже остаются доступны.",
  noscriptVote:
    "Зафиксированное голосование 4 сентября 2026 года: 164 за, 1 против (США) и 6 воздержались (Эстония, Грузия, Литва, Молдова, Сербия и Украина).",
  noscriptData: "Площади стран также доступны в CSV и JSON:",
  countryStaticLead: "Истинный размер в атласе Equal Earth в сравнении с Меркатором.",
  countryDescRatio:
    "{name} в этом атласе Equal Earth занимает {area} км². Меркатор рисует эту страну {note}. Откройте карту, чтобы сравнить оба размера.",
  countryDescSame:
    "{name} занимает {area} км² в этом атласе Equal Earth. У экватора Меркатор почти не меняет её размер.",
  countryDescShort:
    "{name}: истинная площадь {area} км² на карте Equal Earth, со сравнением размера на Меркаторе и цифрами для скачивания.",
  faq: [
    {
      name: "Что такое проекция Equal Earth?",
      text: "Equal Earth — равновеликая псевдоцилиндрическая картографическая проекция. Материки и страны сохраняют истинные относительные размеры, с более знакомыми очертаниями, чем у Галла–Петерса.",
    },
    {
      name: "Почему Африка выглядит больше, чем на Google Картах?",
      text: "Google Карты используют проекцию Меркатора, которая увеличивает сушу у полюсов. Африка примерно в 14 раз больше Гренландии. Проекция Equal Earth показывает это истинное соотношение размеров.",
    },
    {
      name: "Заменила ли Организация Объединённых Наций карту мира?",
      text: "Нет. В сентябре 2026 года Генеральная Ассамблея ООН приняла Correct the Map — просьбу использовать равновеликие проекции, такие как Equal Earth, при сравнении размера стран. Голосование: 164 за, 1 против (Соединённые Штаты) и 6 воздержавшихся (Эстония, Грузия, Литва, Молдова, Сербия и Украина). Резолюция не запрещает Меркатор и не устанавливает границ.",
    },
    {
      name: "Что такое равновеликая проекция?",
      text: "Равновеликая проекция — плоская карта, сохраняющая истинный относительный размер. Земля, вдвое большая на Земле, занимает примерно вдвое больше места на карте. Меркатор не равновеликая. Equal Earth — да.",
    },
    {
      name: "Чем Equal Earth отличается от Меркатора?",
      text: "Меркатор сохраняет направление компаса и растягивает сушу у полюсов. Equal Earth равновеликая: страны сохраняют истинный относительный размер, с более знакомыми очертаниями материков, чем у Галла–Петерса. Этот атлас использует Equal Earth и показывает размер Меркатора как слой сравнения.",
    },
    {
      name: "Насколько Африка больше Гренландии?",
      text: "Африка примерно в 14 раз больше Гренландии. На веб-карте Меркатора они могут выглядеть похожими, потому что Меркатор увеличивает сушу у полюсов. Equal Earth сохраняет это соотношение 14 к 1.",
    },
    {
      name: "Какие данные использует этот атлас?",
      text: "Интерактивный атлас использует векторы Natural Earth 1:50 миллионов. Политическая настенная карта Patterson и физическая карта BMZ в Equal Earth доступны для скачивания.",
    },
  ],
};

const ATLAS_MESSAGES: Record<AtlasLocaleId, AtlasMessages> = { en: EN, es: ES, fr: FR, pt: PT, ar: AR, zh: ZH, ru: RU };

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

function atlasMessages(id: AtlasLocaleId = atlasLocale): AtlasMessages {
  return ATLAS_MESSAGES[id];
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
