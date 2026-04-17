/*
 * @Author: xionghaiying
 * @Date: 2024-06-21 15:03:31
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 17:08:07
 * @Description: 地图与视图统一配置
 */

type NumberTuple2 = [number, number];

interface ViewLocation {
  center: NumberTuple2;
  zoom: number;
  minZoom: number;
  maxZoom: number;
  bearing: number;
  pitch: number;
}

interface ViewOptions {
  antialias: boolean;
  trackResize: boolean;
  renderWorldCopies: boolean;
  dragRotate: boolean;
  attributionControl: boolean;
}

interface ViewConf {
  location: ViewLocation;
  mapOptions: ViewOptions;
}

type AnyRecord = Record<string, unknown>;

interface LayerItem {
  id: string;
  layer: string;
  source: string;
  type?: string;
  title: string;
  url?: string;
  params: AnyRecord;
  opacity?: number;
  checked?: boolean;
  visible?: boolean;
  index?: number;
  extData?: AnyRecord;
}

interface ScenarioItem {
  scenarioName: string;
  scenarioType: string;
  layerList: LayerItem[];
  isDefault: boolean;
}

interface LayerGroup {
  groupName: string;
  groupType: string;
  groupList: LayerItem[];
  isIndeterminate?: boolean;
  checkAll?: boolean;
  checkList?: string[];
}

interface MapConfig {
  superMapUrl: string;
  geoserverUrl: string;
  mapboxGLIondefaultAccessToken: string;
  getBasicLayer: () => LayerItem[];
  getScenarioList: () => ScenarioItem[];
  getLayers: () => LayerGroup[];
}

// 场景视图配置
const viewConf: ViewConf = {
  location: {
    center: [112.97, 28.22],
    zoom: 12,
    minZoom: 7,
    maxZoom: 19,
    bearing: 0,
    pitch: 0,
  },
  // 其他地图配置项
  mapOptions: {
    antialias: true, // 抗锯齿
    trackResize: true, // 自适应高度
    renderWorldCopies: false, // 地图不重复
    dragRotate: false,
    attributionControl: false,
  },
};

// 天地图服务 key
const getTDTKey = (): string => {
  return "e24c815473fe46d8c8a8cbaf8fdf9b42";
};

// 地图配置
const mapConf: MapConfig = {
  // 项目自部署iServer
  superMapUrl: "http://222.219.141.174:8090",
  // geoserver地址
  geoserverUrl: "http://39.91.167.36:8090/geoserver",
  // mapbox token
  mapboxGLIondefaultAccessToken: "",
  // 初始化基础dataSource
  getBasicLayer: function () {
    return [
      // 基础绘制图层
      {
        id: "basic_drawing",
        layer: "basic_drawing",
        source: "basic_drawing",
        type: "900",
        title: "基础绘制",
        index: 100,
        isShow: true,
        params: {},
      } as LayerItem,
    ];
  },
  // 底图方案 todo:暂时没有用，以后用于做切换底图方案
  getScenarioList: function () {
    return [
      {
        scenarioName: "矢量",
        scenarioType: "vector",
        layerList: [
          {
            id: "mapservice_vec_w",
            layer: "mapservice_vec_w",
            source: "imagerLayer",
            type: "raster",
            title: "天地图-矢量",
            url: `https://t0.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=${getTDTKey()}`,
            params: {
              layer: "tdtBasicLayer",
              style: "default",
              format: "tiles",
              tileMatrixSetID: "GoogleMapsCompatible",
              subdomains: ["t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7"],
            },
            opacity: 1,
            index: 0,
            checked: true,
            extData: {},
          },
          {
            id: "mapservice_cva_w",
            layer: "mapservice_cva_w",
            source: "imagerLayer",
            type: "raster",
            title: "天地图-矢量注记",
            url: `https://t0.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=${getTDTKey()}`,
            params: {
              layer: "tdtBasicLayer",
              style: "default",
              format: "tiles",
              tileMatrixSetID: "GoogleMapsCompatible",
              subdomains: ["t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7"],
            },
            opacity: 1,
            index: 1,
            checked: false,
            extData: {},
          },
        ],
        isDefault: false,
      },
      {
        scenarioName: "影像",
        scenarioType: "image",
        layerList: [
          {
            id: "mapservice_img_w",
            layer: "mapservice_img_w",
            source: "layerSource-img_w",
            type: "raster",
            title: "天地图-影像",
            url: `https://t0.tianditu.gov.cn/DataServer?T=img_c&x={x}&y={y}&l={z}&tk=${getTDTKey()}`,
            params: {
              layer: "tdtBasicLayer",
              style: "default",
              format: "tiles",
              tileMatrixSetID: "GoogleMapsCompatible",
              subdomains: ["t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7"],
            },
            opacity: 1,
            index: 0,
            checked: true,
            extData: {},
          },
          {
            id: "mapservice_cia_w",
            layer: "mapservice_cia_w",
            source: "layerSource-cia_w",
            type: "raster",
            title: "天地图-影像注记",
            url: `https://t0.tianditu.gov.cn/DataServer?T=cia_c&x={x}&y={y}&l={z}&tk=${getTDTKey()}`,
            params: {
              layer: "tdtBasicLayer",
              style: "default",
              format: "tiles",
              tileMatrixSetID: "GoogleMapsCompatible",
              subdomains: ["t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7"],
            },
            opacity: 1,
            index: 1,
            checked: true,
            extData: {},
          },
        ],
        isDefault: true,
      },
      {
        scenarioName: "地形",
        scenarioType: "terrian",
        layerList: [
          {
            id: "modelservice_terrain",
            layer: "modelservice_terrain",
            source: "terrainLayer",
            type: "CesiumTerrainProvider",
            title: "地形",
            url: "/3dModel/terrians",
            params: {},
            opacity: 1,
            index: 2,
            checked: false,
            extData: {},
          },
        ],
        isDefault: false,
      },
      // {
      //   scenarioName: "影像",
      //   scenarioType: "image",
      //   layerList: [
      //     {
      //       id: "mapservice_tms",
      //       layer: "mapservice_tms",
      //       source: "tmsLayer",
      //       type: "raster",
      //       title: "TMS-影像",
      //       url: "http://220.170.90.49:8004/googleData/tms",
      //       params: {
      //         fileExtension: "jpg",
      //         maximumLevel: 4,
      //         Rectangle: [-180.0, -85.0, 180.0, 85.0],
      //       },
      //       opacity: 1,
      //       index: 5,
      //       checked: false,
      //       extData: {},
      //     },
      //   ],
      //   isDefault: false,
      // },
    ];
  },
  // 获取图层配置
  getLayers: function () {
    return [];
  },
};

export { viewConf, getTDTKey, mapConf };
