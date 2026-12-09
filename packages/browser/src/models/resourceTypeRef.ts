// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ResourceTypeId, ResourceTypeIdSerializer } from "./resourceTypeId.js";
/** A resource type named by another resource. */
export interface ResourceTypeRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: ResourceTypeId;
}

/** Converts `ResourceTypeRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceTypeRefSerializer = {
  parse(json: any, path = "$"): ResourceTypeRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: ResourceTypeIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: ResourceTypeRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: ResourceTypeIdSerializer.serialize(value.id),
    };
  },
};
