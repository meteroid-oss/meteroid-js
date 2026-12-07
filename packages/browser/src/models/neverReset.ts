// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A lifetime cap: the usage never starts again. */
export interface NeverReset {
  /** `never`: names this variant of `Reset`. */
  type: "never";
}

/** Converts `NeverReset` values from (`parse`) and to (`serialize`) their JSON form. */
export const NeverResetSerializer = {
  parse(json: any, path = "$"): NeverReset {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "never")
          : "never",
    };
  },

  serialize(value: NeverReset): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "never",
    };
  },
};
