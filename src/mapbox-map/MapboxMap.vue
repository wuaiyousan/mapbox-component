<!--
 * @Author: xionghaiying 1163702239@qq.com
 * @Date: 2026-04-16 17:14:33
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 15:18:41
 * @FilePath: \mapbox-component\src\mapbox-map\MapboxMap.vue
 * @Description: Mapbox地图组件
-->
<template>
  <div class="viewer-view">
    <!-- 地图容器 -->
    <BasicMap class="viewer-map" ref="mapRef" @viewer-loaded="viewerLoaded">
      <slot name="mapSlot"></slot>
    </BasicMap>
    <!---->
    <EventCollection/>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import type { Map } from "mapbox-gl";

// 组件
import BasicMap from "./basic/BasicMap.vue";
import EventCollection from "./basic/EventCollection.vue";

type BasicMapExpose = {
  doInit: (payload?: { sceneList?: unknown[] }) => Promise<void>;
};

// 事件

onMounted(() => {
  if (mapRef.value) {
    mapRef.value.doInit();
  }
});

onBeforeUnmount(() => {
  const toEarth = window.mapObj;
  if (toEarth) {
    toEarth.remove();
    window.mapObj = null;
  }
});

const mapRef = ref<BasicMapExpose | null>(null);

const viewerLoaded = () => {
  const viewer: Map | null = window.mapObj;
  if (viewer) {
    viewer.resize();
  }
};
</script>

<style scoped>
.viewer-view {
  width: 100%;
  height: 100%;
}
.viewer-map {
  top: 0;
  left: 0;
  height: 100%;
}
</style>
