// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Unit, UnitSerializer } from "./unit.js";
/** The usage of the last `interval` `unit`s, up to now. Sends no alerts. */
export interface SlidingWindowReset {
  /** At least 1. */
  interval: number;
  /** `sliding_window`: names this variant of `Reset`. */
  type: "sliding_window";
  /** The unit of the window. */
  unit: Unit;
}

/** Converts `SlidingWindowReset` values from (`parse`) and to (`serialize`) their JSON form. */
export const SlidingWindowResetSerializer = {
  parse(json: any, path = "$"): SlidingWindowReset {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["interval", "type", "unit"]),
      interval: decodeInteger(json["interval"], path, "interval"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "sliding_window")
          : "sliding_window",
      unit: UnitSerializer.parse(json["unit"], decodePath(path, "unit")),
    };
  },

  serialize(value: SlidingWindowReset): any {
    return {
      ...extraProperties(value, ["interval", "type", "unit"]),
      interval: value.interval,
      type: value.type ?? "sliding_window",
      unit: UnitSerializer.serialize(value.unit),
    };
  },
};
