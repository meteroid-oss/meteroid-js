// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Not entitled: a boolean switched off, or a limit not granted at all. */
export interface OffValue {
  /** `off`: names this variant of `EntitlementValue`. */
  type: "off";
}

/** Converts `OffValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const OffValueSerializer = {
  parse(json: any, path = "$"): OffValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "off")
          : "off",
    };
  },

  serialize(value: OffValue): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "off",
    };
  },
};
