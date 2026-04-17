import type mapboxgl from "mapbox-gl";

declare global {
  interface Window {
    mapObj: mapboxgl.Map | null;
    mapboxgl?: typeof mapboxgl;
  }
}

export {};
