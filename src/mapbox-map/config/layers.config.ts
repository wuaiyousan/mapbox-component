/*
 * @Author: xionghaiying
 * @Date: 2022-07-08 17:06:49
 * @LastEditors: xionghaiying
 * @LastEditTime: 2024-07-10 10:49:12
 * @Description: 图层配置
 */

import { mapConf } from "./map.config";

type LayerCheckboxItem = {
  id: string;
  checked: boolean;
  visible?: boolean;
  configParam?: Record<string, unknown>;
};

type LayerTypeGroup = {
  type: string;
  list: LayerCheckboxItem[];
};

type LayersPathMap = Record<string, LayerTypeGroup[]>;

type SourceLayerGroup = ReturnType<typeof mapConf.getLayers>[number];
type SourceLayerItem = SourceLayerGroup["groupList"][number];

type LayerItem = SourceLayerItem & {
  visible?: boolean;
  configParam?: Record<string, unknown>;
  groupType?: string;
};

type LayerGroup = SourceLayerGroup & {
  groupList: LayerItem[];
  isIndeterminate?: boolean;
  checkAll?: boolean;
  checkList?: string[];
};

// 依据场景和专题的图层配置
const layersObj: LayersPathMap = {
  "/supply/comprehensive": [
    {
      type: "district",
      list: [
        { id: "featuresmap_County", checked: true },
        { id: "featuresmap_Town", checked: false },
      ],
    },
    {
      type: "pipe-network",
      list: [
        { id: "mapservice_pipeline", checked: true },
        { id: "mapservice_pipeline_all", checked: false },
      ],
    },
    {
      type: "stations",
      list: [{ id: "dataservice_PZ", checked: true }],
    },
    {
      type: "water-engineering",
      list: [{ id: "dataservice_shuiyuan", checked: true }],
    },
  ],
  "/supply/DMA": [
    {
      type: "district",
      list: [{ id: "featuresmap_County", checked: true }],
    },
    {
      type: "dma-partition",
      list: [{ id: "dataservice_fenqu", checked: true }],
    },
  ],
  "/supply/om-inspection": [
    {
      type: "district",
      list: [{ id: "featuresmap_County", checked: true }],
    },
    {
      type: "xj-engineering",
      list: [{ id: "dataservice_engineering", checked: true }],
    },
  ],
};

function buildTypeConf(groups: SourceLayerGroup[]): Record<string, SourceLayerItem[]> {
  const out: Record<string, SourceLayerItem[]> = {};
  groups.forEach((group) => {
    out[group.groupType] = group.groupList || [];
  });
  return out;
}

// 通过模块图层路径获取所有图层
function getLayersByPath(
  path: string,
  detailConf: LayersPathMap = layersObj,
  typeConf: Record<string, SourceLayerItem[]> = buildTypeConf(mapConf.getLayers())
): LayerItem[] {
  const out: LayerItem[] = [];
  ([] as LayerTypeGroup[]).concat(detailConf[path] || []).forEach((typeItem) => {
    if (typeItem) {
      const { type, list } = typeItem;
      const toTypeList = typeConf[type] || [];
      list.forEach((it) => {
        const single = toTypeList.find((k) => k.id === it.id);
        if (single) {
          out.push(Object.assign({}, single, it));
        }
      });
    }
  });
  return out;
}

// 依据图层配置属性，获取新的图层
function layerByGroup(fromGroup: SourceLayerGroup, fromLayerConf: LayerCheckboxItem): LayerItem {
  const { id, visible, configParam } = fromLayerConf;
  return Object.assign(
    {},
    fromGroup.groupList.find((val) => {
      if (val.id === id) {
        return val;
      }
      return undefined;
    }),
    { visible, configParam, groupType: fromGroup.groupType }
  );
}

// 通过图层组设置checkbox状态
function checkboxByGroup(theGroup: LayerTypeGroup): {
  checkAll: boolean;
  checkList: string[];
  isIndeterminate: boolean;
} {
  const toSelect = theGroup.list.filter((val) => val.checked).map((val) => val.id);
  const total = theGroup.list.length;
  const count = toSelect.length;
  return {
    checkAll: total === count,
    checkList: toSelect,
    isIndeterminate: count > 0 && count < total,
  };
}

// 通过moduleId装配图层组
function getlayersByModule(moduleId: string): LayerGroup[] {
  const layerGroups = layersObj[moduleId];
  if (!layerGroups) {
    return [];
  }
  const fromLayers = mapConf.getLayers();
  const toList: LayerGroup[] = [];
  for (let i = 0, len = layerGroups.length; i < len; i++) {
    const theGroup = layerGroups[i];
    const toGroup = fromLayers.find((val) => val.groupType === theGroup.type);
    if (!toGroup) {
      continue;
    }
    toList.push(
      Object.assign(
        {},
        toGroup,
        {
          groupList: theGroup.list.map((val) => layerByGroup(toGroup, val)),
        },
        checkboxByGroup(theGroup)
      ) as LayerGroup
    );
  }
  return toList;
}

// 获取所有的图层映射
function getLayersMap(layersConf: LayersPathMap = layersObj): Record<string, LayerItem[]> {
  const out: Record<string, LayerItem[]> = {};
  Object.keys(layersConf).forEach((it) => {
    out[it] = getLayersByPath(it);
  });
  return out;
}

export const layersByPath = getLayersByPath;
export const layersByModule = getlayersByModule;
export const layersMap = getLayersMap;
