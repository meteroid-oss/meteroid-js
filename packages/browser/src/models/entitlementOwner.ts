// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type OwnerType, OwnerTypeSerializer } from "./ownerType.js";
/** What a row belongs to. */
export interface EntitlementOwner {
  /** The owner's id, of its `type`'s prefix (`plan_…`, `cus_…`). */
  id: string;
  /** The plan and version's, the add-on's or the customer's name, where known. */
  name?: string | undefined;
  /** What owns the row. */
  type: OwnerType;
}

/** Converts `EntitlementOwner` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementOwnerSerializer = {
  parse(json: any, path = "$"): EntitlementOwner {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "name", "type"]),
      id: decodeString(json["id"], path, "id"),
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      type: OwnerTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: EntitlementOwner): any {
    return {
      ...extraProperties(value, ["id", "name", "type"]),
      id: value.id,
      name: value.name,
      type: OwnerTypeSerializer.serialize(value.type),
    };
  },
};
