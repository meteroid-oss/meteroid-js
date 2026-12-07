// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ResourceId, ResourceIdSerializer } from "./resourceId.js";
/** The resource a snapshot is for. */
export interface SnapshotResource {
  /** A stored resource's id; absent for one named ad hoc. */
  id?: ResourceId | undefined;
  /** The key value named. */
  key: string;
  /** The type's code. */
  type: string;
}

/** Converts `SnapshotResource` values from (`parse`) and to (`serialize`) their JSON form. */
export const SnapshotResourceSerializer = {
  parse(json: any, path = "$"): SnapshotResource {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "key", "type"]),
      id:
        json["id"] != null
          ? ResourceIdSerializer.parse(json["id"], decodePath(path, "id"))
          : undefined,
      key: decodeString(json["key"], path, "key"),
      type: decodeString(json["type"], path, "type"),
    };
  },

  serialize(value: SnapshotResource): any {
    return {
      ...extraProperties(value, ["id", "key", "type"]),
      id: value.id != null ? ResourceIdSerializer.serialize(value.id) : undefined,
      key: value.key,
      type: value.type,
    };
  },
};
