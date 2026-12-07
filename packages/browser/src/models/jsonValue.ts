// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Any JSON value. */
export interface JsonValue {
  /** The value, any JSON. */
  json: unknown;
  /** `json`: names this variant of `EntitlementValue`. */
  type: "json";
}

/** Converts `JsonValue` values from (`parse`) and to (`serialize`) their JSON form. */
export const JsonValueSerializer = {
  parse(json: any, path = "$"): JsonValue {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["json", "type"]),
      json: json["json"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "json")
          : "json",
    };
  },

  serialize(value: JsonValue): any {
    return {
      ...extraProperties(value, ["json", "type"]),
      json: value.json,
      type: value.type ?? "json",
    };
  },
};
