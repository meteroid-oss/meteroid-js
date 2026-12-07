// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A limit's value: at most `limit`. */
export interface LimitValue {
  /** Not negative. */
  limit: string;
  /** `limit`: names this variant of `EntitlementValue`. */
  type: "limit";
}

/** Converts `LimitValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const LimitValueSerializer = {
  parse(json: any, path = "$"): LimitValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["limit", "type"]),
      limit: decodeString(json["limit"], path, "limit"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "limit")
          : "limit",
    };
  },

  serialize(value: LimitValue): any {
    return {
      ...extraProperties(value, ["limit", "type"]),
      limit: value.limit,
      type: value.type ?? "limit",
    };
  },
};
