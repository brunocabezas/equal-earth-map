import type * as D3 from "d3";
import type * as TopoJSONClient from "topojson-client";
import type * as TopoJSON from "topojson-specification";

export {};

declare global {
  const d3: typeof D3;
  const topojson: typeof TopoJSONClient;

  type GeoProjection = D3.GeoProjection;
  type GeoPath = D3.GeoPath<unknown, D3.GeoPermissibleObjects>;
  type D3GeoObject = D3.GeoPermissibleObjects;
  type ZoomTransform = D3.ZoomTransform;
  type CountriesTopology = TopoJSON.Topology<{
    countries: TopoJSON.GeometryCollection<CountryProps>;
  }>;

  interface GoatCounter {
    count: (opts: { path: string; title: string; event: boolean }) => void;
  }

  interface PostHog {
    init: (key: string, options: Record<string, unknown>) => void;
    capture: (event: string, props?: Record<string, unknown>) => void;
  }

  /** Not in the DOM types: only some browsers have it. */
  interface Navigator {
    readonly connection?: { readonly saveData?: boolean };
  }

  interface Window {
    EQUAL_EARTH_SITE?: SiteConfig;
    EQUAL_EARTH_VERSION?: SiteVersion;
    ATLAS_PACK?: AtlasMessages;
    /** True area in km² and how many times larger Mercator draws it, by country name. */
    ATLAS_SIZES?: Record<string, [trueKm2: number, ratio: number | null]>;
    goatcounter?: GoatCounter;
    posthog?: PostHog;
  }
}
