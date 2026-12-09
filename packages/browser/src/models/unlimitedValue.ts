// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A limit without bound. */
export interface UnlimitedValue {
  /** `unlimited`: names this variant of `EntitlementValue`. */
  type: "unlimited";
}

/** Converts `UnlimitedValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnlimitedValueSerializer = {
  parse(json: any, path = "$"): UnlimitedValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "unlimited")
          : "unlimited",
    };
  },

  serialize(value: UnlimitedValue): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "unlimited",
    };
  },
};
