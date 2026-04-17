/*
 * @Author: xionghaiying
 * @Date: 2025-07-31 09:17:49
 * @LastEditors: xionghaiying
 * @LastEditTime: 2025-08-22 09:23:57
 * @Description:
 */
import mitt from "mitt";

const emitter = mitt<Record<string, unknown>>();

export default function eventMapBus() {
  function doEventOn(eventName: string, eventHandler: (event: unknown) => void): void {
    emitter.on(eventName, eventHandler);
  }

  function doEventSend(eventName: string, eventInfo?: unknown): void {
    emitter.emit(eventName, eventInfo);
  }

  function doEventOff(eventName: string, eventHandler: (event: unknown) => void): void {
    emitter.off(eventName, eventHandler);
  }

  return {
    doEventOn,
    doEventSend,
    doEventOff,
  };
}
