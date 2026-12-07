// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A boolean feature switched on. */
export interface OnValue {
  /** `on`: names this variant of `EntitlementValue`. */
  type: "on";
}

/** Converts `OnValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const OnValueSerializer = {
  parse(json: any, path = "$"): OnValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null ? (decodeString(json["type"], path, "type") as "on") : "on",
    };
  },

  serialize(value: OnValue): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "on",
    };
  },
};
