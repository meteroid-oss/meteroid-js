// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
/**
 * A customer's resource: `{"id": "res_…"}` for a stored one, or its type and key value,
 * `{"type": "site", "key": "s1"}`, which a check, a snapshot or a usage report may name without
 * the resource being stored. Send `id`, or `type` and `key`.
 */
export interface ResourceName {
  /** A stored resource's id. */
  id?: ResourceId | null | undefined;
  /** With `type`: the resource's key value (`s1`). */
  key?: string | null | undefined;
  /** With `key`: the resource type's code, or its id. */
  type?: string | null | undefined;
}

/** Converts `ResourceName` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceNameSerializer = {
  parse(json: any, path = "$"): ResourceName {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "key", "type"]),
      id:
        json["id"] != null
          ? ResourceIdSerializer.parse(json["id"], decodePath(path, "id"))
          : json["id"],
      key: json["key"] != null ? decodeString(json["key"], path, "key") : json["key"],
      type:
        json["type"] != null ? decodeString(json["type"], path, "type") : json["type"],
    };
  },

  serialize(value: ResourceName): any {
    return {
      ...extraProperties(value, ["id", "key", "type"]),
      id: value.id != null ? ResourceIdSerializer.serialize(value.id) : value.id,
      key: value.key,
      type: value.type,
    };
  },
};
