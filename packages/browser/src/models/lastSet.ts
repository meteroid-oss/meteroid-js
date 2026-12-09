// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/** The last `set` of a count. */
export interface LastSet {
  at: Date;
  count: string;
  key?: string | undefined;
}

/** Converts `LastSet` values from (`parse`) and to (`serialize`) their JSON form. */
export const LastSetSerializer = {
  parse(json: any, path = "$"): LastSet {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["at", "count", "key"]),
      at: decodeDateTime(json["at"], path, "at"),
      count: decodeString(json["count"], path, "count"),
      key: json["key"] != null ? decodeString(json["key"], path, "key") : undefined,
    };
  },

  serialize(value: LastSet): any {
    return {
      ...extraProperties(value, ["at", "count", "key"]),
      at: value.at,
      count: value.count,
      key: value.key,
    };
  },
};
