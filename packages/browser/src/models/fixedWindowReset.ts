// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Unit, UnitSerializer } from "./unit.js";
/** Every `interval` `unit`s, counted from the subscription's start. */
export interface FixedWindowReset {
  /** At least 1. */
  interval: number;
  /** `fixed_window`: names this variant of `Reset`. */
  type: "fixed_window";
  /** The unit of the window. */
  unit: Unit;
}

/** Converts `FixedWindowReset` values from (`parse`) and to (`serialize`) their JSON form. */
export const FixedWindowResetSerializer = {
  parse(json: any, path = "$"): FixedWindowReset {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["interval", "type", "unit"]),
      interval: decodeInteger(json["interval"], path, "interval"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "fixed_window")
          : "fixed_window",
      unit: UnitSerializer.parse(json["unit"], decodePath(path, "unit")),
    };
  },

  serialize(value: FixedWindowReset): any {
    return {
      ...extraProperties(value, ["interval", "type", "unit"]),
      interval: value.interval,
      type: value.type ?? "fixed_window",
      unit: UnitSerializer.serialize(value.unit),
    };
  },
};
