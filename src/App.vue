<!--
 * @Author: xionghaiying 1163702239@qq.com
 * @Date: 2026-04-17 09:24:32
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 10:10:55
 * @FilePath: \mapbox-component\src\App.vue
 * @Description: 
-->
<script setup lang="ts">
import { defineAsyncComponent } from "vue";

const MapboxMap = defineAsyncComponent(() => import("./mapbox-map/MapboxMap.vue"));
const MapboxTest = defineAsyncComponent(() => import("./example/MapboxTest.vue"));
</script>

<template>
  <MapboxMap />
  <MapboxTest></MapboxTest>
</template>

<style lang="scss" scoped></style>
