// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The resource a level is for: its type's code and its key value. */
export interface LevelResource {
  key: string;
  /** The resource type's code. */
  type: string;
}

/** Converts `LevelResource` values from (`parse`) and to (`serialize`) their JSON form. */
export const LevelResourceSerializer = {
  parse(json: any, path = "$"): LevelResource {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["key", "type"]),
      key: decodeString(json["key"], path, "key"),
      type: decodeString(json["type"], path, "type"),
    };
  },

  serialize(value: LevelResource): any {
    return {
      ...extraProperties(value, ["key", "type"]),
      key: value.key,
      type: value.type,
    };
  },
};
