// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Unit, UnitSerializer } from "./unit.js";
/** On calendar boundaries (the 1st of each month…), every `interval` calendar `unit`s. */
export interface CalendarReset {
  /** At least 1. */
  interval: number;
  /** `calendar`: names this variant of `Reset`. */
  type: "calendar";
  /** The calendar unit counted. */
  unit: Unit;
}

/** Converts `CalendarReset` values from (`parse`) and to (`serialize`) their JSON form. */
export const CalendarResetSerializer = {
  parse(json: any, path = "$"): CalendarReset {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["interval", "type", "unit"]),
      interval: decodeInteger(json["interval"], path, "interval"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "calendar")
          : "calendar",
      unit: UnitSerializer.parse(json["unit"], decodePath(path, "unit")),
    };
  },

  serialize(value: CalendarReset): any {
    return {
      ...extraProperties(value, ["interval", "type", "unit"]),
      interval: value.interval,
      type: value.type ?? "calendar",
      unit: UnitSerializer.serialize(value.unit),
    };
  },
};
