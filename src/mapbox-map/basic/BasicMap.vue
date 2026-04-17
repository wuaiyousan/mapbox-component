<template>
  <div class="basic-map-container" id="mapbox-basic" ref="mapContainerRef">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import type { MapboxOptions } from "mapbox-gl";

import { mapConf, viewConf } from "../config/map.config";
import eventMapBus from "../utils/eventMapBus.ts";
import type { ScenarioLayer } from "../types/map.types";

import UseMap from "../uses/UseMap";
const { initScenarioLayer } = UseMap();

type InitPayload = {
  sceneList?: ScenarioLayer[];
};

// 获取底图图层列表
const getDefaultScenarioLayers = (): ScenarioLayer[] => {
  const defaultLayers = mapConf
    .getScenarioList()
    .filter((item) => item.isDefault);
  return defaultLayers.flatMap((item) =>
    item.layerList.filter((it) => it.checked),
  );
};

const { mapOptions, location } = viewConf;
const { doEventSend } = eventMapBus();

const emit = defineEmits<{
  (e: "viewer-loaded", payload: InitPayload): void;
}>();

const doInit = async (): Promise<void> => {
  const initLayers = getDefaultScenarioLayers();
  await initMap({ sceneList: initLayers });
  emit("viewer-loaded", { sceneList: initLayers });
};

// 对外公开的方法
defineExpose({
  doInit,
});

onMounted(() => {});

onBeforeUnmount(() => {
  if (window.mapObj) {
    window.mapObj.remove();
    window.mapObj = null;
  }
});

const mapContainerRef = ref<HTMLDivElement | null>(null);

const initMap = async ({ sceneList }: InitPayload): Promise<boolean> => {
  if (!mapContainerRef.value) {
    return false;
  }

  if (window.mapObj) {
    window.mapObj.remove();
    window.mapObj = null;
  }

  if (!window.mapboxgl) {
    console.error(
      "mapboxgl is not loaded. Please check index.html static script path.",
    );
    return false;
  }
  const mapboxgl = window.mapboxgl;

  // 默认使用本地样式，避免 token 无效导致 401/CORS 连锁报错。
  const useHostedMapboxStyle = false;
  const mapboxToken = mapConf.mapboxGLIondefaultAccessToken?.trim();
  if (useHostedMapboxStyle && mapboxToken) {
    mapboxgl.accessToken = mapboxToken;
  }

  const options: MapboxOptions = {
    container: mapContainerRef.value,
    style: {
      version: 8,
      sources: {},
      layers: [],
    },
    center: location.center,
    zoom: location.zoom,
    bearing: location.bearing,
    pitch: location.pitch,
    ...mapOptions,
  };

  const map = new mapboxgl.Map(options);

  map.on("load", () => {
    // 添加底图
    initScenarioLayer(map, sceneList || []);
    map.resize();
  });

  // 保存实例到全局
  window.mapObj = map;

  doEventSend("map-inited", { a: 1 });

  return true;
};
</script>

<style lang="scss" scoped>
.basic-map-container {
  width: 100%;
  height: 100vh; /* 或固定高度，如 600px */
  position: relative; /* 关键！确保控件能正确定位 */
  margin: 0;
  padding: 0;
  overflow: hidden; /* 可选，防止滚动条影响布局 */
}
</style>
