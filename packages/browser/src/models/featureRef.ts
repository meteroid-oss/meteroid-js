// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type FeatureId, FeatureIdSerializer } from "./featureId.js";
/** A feature named by another resource. */
export interface FeatureRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: FeatureId;
}

/** Converts `FeatureRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureRefSerializer = {
  parse(json: any, path = "$"): FeatureRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: FeatureIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: FeatureRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: FeatureIdSerializer.serialize(value.id),
    };
  },
};
