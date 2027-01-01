// What the map uses of D3 and TopoJSON, as the globals `d3` and `topojson`. Bundled by copy-vendor.mjs.
import {
  geoArea,
  geoEqualEarth,
  geoEqualEarthRaw,
  geoGraticule10,
  geoMercator,
  geoMercatorRaw,
  geoPath,
  geoProjection,
} from "d3-geo";
import { pointer, select } from "d3-selection";
import { zoom, zoomIdentity } from "d3-zoom";
import { feature } from "topojson-client";

globalThis.d3 = {
  geoArea,
  geoEqualEarth,
  geoEqualEarthRaw,
  geoGraticule10,
  geoMercator,
  geoMercatorRaw,
  geoPath,
  geoProjection,
  pointer,
  select,
  zoom,
  zoomIdentity,
};
globalThis.topojson = { feature };
