/*
 * @Author: xionghaiying 1163702239@qq.com
 * @Date: 2026-04-17 16:58:50
 * @LastEditors: xionghaiying 1163702239@qq.com
 * @LastEditTime: 2026-04-17 17:02:36
 * @FilePath: \mapbox-component\src\mapbox-map\types\map.types.ts
 * @Description: 公共类型文件
 */
export type ScenarioLayer = {
  id: string;
  source: string;
  layer: string;
  title?: string;
  url?: string;
  checked?: boolean;
  index?: number;
  opacity?: number;
};
