<!--
 * @Author: xionghaiying
 * @Date: 2025-08-04 16:34:56
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 10:11:46
 * @Description: 
-->
<template>
  <div class="biz-panel">
    <div class="panel-block">
      <div class="title">选择模块</div>
      <div class="line">
        <span class="line-label">ModuleID：</span>
        <el-select class="line-input" v-model="toModule" placeholder="请选择" clearable>
          <el-option-group v-for="group in modulesList" :key="group.label" :label="group.label">
            <el-option v-for="item in group.options" :key="item.value" :label="item.label" :value="item.value"> </el-option>
          </el-option-group>
        </el-select>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">BaseTest</div>
      <div class="line">
        <el-button @click="onTest">测试</el-button>
        <el-button @click="xhyTest">数据结构测试</el-button>
        <el-button @click="getSenceImage">保存视窗图片</el-button>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">Draw</div>
      <div class="line">
        <el-button @click="onDraw('point')">point</el-button>
        <el-button @click="onDraw('polyline')">polyline</el-button>
        <el-button @click="onDraw('polygon')">polygon</el-button>
        <el-button @click="onDraw('rectangle')">rectangle</el-button>
      </div>
      <div class="line">
        <el-button @click="onDrawClear()">clearDraw</el-button>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">Measure</div>
      <div class="line">
        <el-button @click="onMeasureCircle()">圆</el-button>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">weather</div>
      <div class="line">
        <el-button @click="onRain">雨</el-button>
        <el-button @click="onSnow">雪</el-button>
        <el-button @click="onFog">雾</el-button>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">entity</div>
      <div class="line">
        <el-button @click="addEntityPolyline">添加polyline</el-button>
        <el-button @click="updateEntityProperties">修改properties属性</el-button>
        <el-button @click="addEntityPolygon">添加polygon</el-button>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">entity - EventListener</div>
      <div class="line">
        <el-button @click="addEntityEventListener">addEventListener</el-button>
      </div>
    </div>
    <div class="panel-block">
      <div class="title">primitiveCollection</div>
      <div class="line">
        <el-button @click="addPrimitiveCollection">addPrimitiveCollection</el-button>
      </div>
    </div>
    <!-- 隐藏的下载链接 -->
    <a id="download-link" download></a>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { modulesList } from "./js/cesium-test.data.ts";
import eventMapBus from "../mapbox-map/utils/eventMapBus.ts";

const { doEventSend } = eventMapBus();

const toModule = ref<string>("");

const xhyTest = (): void => {
  doEventSend("map-test", { type: "xhy-test", moduleId: toModule.value });
};

const onTest = (): void => {
  doEventSend("map-test", { type: "base-test", moduleId: toModule.value });
};

const getSenceImage = (): void => {
  doEventSend("map-export-image", { moduleId: toModule.value });
};

type DrawMode = "point" | "polyline" | "polygon" | "rectangle";

const onDraw = (mode: DrawMode): void => {
  doEventSend("map-draw", { mode });
};

const onDrawClear = (): void => {
  doEventSend("map-draw-clear", {});
};

const onMeasureCircle = (): void => {
  doEventSend("map-measure-circle", {});
};

const onRain = (): void => {
  doEventSend("map-weather", { weather: "rain" });
};

const onSnow = (): void => {
  doEventSend("map-weather", { weather: "snow" });
};

const onFog = (): void => {
  doEventSend("map-weather", { weather: "fog" });
};

const addEntityPolyline = (): void => {
  doEventSend("map-entity-polyline", {});
};

const updateEntityProperties = (): void => {
  doEventSend("map-entity-update-properties", {});
};

const addEntityPolygon = (): void => {
  doEventSend("map-entity-polygon", {});
};

const addEntityEventListener = (): void => {
  doEventSend("map-entity-event-listener", {});
};

const addPrimitiveCollection = (): void => {
  doEventSend("map-primitive-collection", {});
};

</script>

<style lang="scss" scoped>
.biz-panel {
  position: absolute;
  top: 10px;
  left: 2px;
  width: 400px;
  z-index: 1000;
  background: #fff;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;

  .panel-block {
    font-size: 12px;

    .title {
      height: 24px;
      line-height: 24px;
      padding-left: 8px;
      margin-bottom: 8px;
      background: #7f9dc3;
      color: #fff;
    }

    .line {
      margin-bottom: 8px;
    }

    .line-label {
      margin-left: 12px;
    }

    .line-input {
      width: 240px;

      &.sm {
        width: 80px;
      }
    }
    .line-btn {
      margin-left: 12px;
    }
  }
}
#download-link {
  display: none;
}
</style>
