<!--
 * @Author: xionghaiying
 * @Date: 2025-08-06 10:57:23
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 10:09:40
 * @Description: 
-->
<template></template>

<script setup lang="ts">
import { onUnmounted } from "vue";

import eventMapBus from "../utils/eventMapBus.ts";

const { doEventOn, doEventOff } = eventMapBus();

// 测试
const mapTest = (data: unknown) => {
  console.log("xhy----mapTest", data);
};

const mapInited = () => {
  // 订阅与发送
  doEventOn("map-test", mapTest);
};

//
doEventOn("map-inited", mapInited);

onUnmounted(() => {
  doEventOff("map-test", mapTest);
});
</script>

<style lang="scss" scoped></style>
