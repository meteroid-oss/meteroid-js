// this file is @generated
import { decodeString } from "../decode.js";
/** A unit of time. */
export const Unit = {
  Hour: "hour",
  Day: "day",
  Week: "week",
  Month: "month",
  Year: "year",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

/** Converts `Unit` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnitSerializer = {
  parse(json: any, path = "$"): Unit {
    return decodeString(json, path);
  },

  serialize(value: Unit): any {
    return value;
  },
};
