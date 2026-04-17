/*
 * @Author: xionghaiying
 * @Date: 2022-05-10 09:28:25
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 17:09:16
 * @Description: useMap
 */
import type { Map } from "mapbox-gl";
import type { ScenarioLayer } from "../types/map.types";

export default function UseMap() {
  const initScenarioLayer = (
    map: Map,
    sceneList: ScenarioLayer[] = [],
  ): void => {
    const layers = sceneList
      .filter((item) => item.checked !== false && item.url)
      .sort((a, b) => (a.index || 0) - (b.index || 0));

    layers.forEach((item) => {
      // Use a unique source id per layer; otherwise multiple layers that share
      const sourceId = item.source;
      const layerId = item.layer;

      if (!map.getSource(sourceId)) {
        map.addSource(sourceId, {
          type: "raster",
          tiles: [item.url as string],
          tileSize: 256,
        } as any);
      }

      if (!map.getLayer(layerId)) {
        map.addLayer({
          id: layerId,
          type: "raster",
          source: sourceId,
          paint: {
            "raster-opacity":
              typeof item.opacity === "number" ? item.opacity : 1,
          },
        } as any);
      }
    });
  };

  return {
    initScenarioLayer,
  };
}
