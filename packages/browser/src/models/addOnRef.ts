// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnId, AddOnIdSerializer } from "./addOnId.js";
/** A add-on named by another resource. */
export interface AddOnRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: AddOnId;
}

/** Converts `AddOnRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddOnRefSerializer = {
  parse(json: any, path = "$"): AddOnRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: AddOnIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: AddOnRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: AddOnIdSerializer.serialize(value.id),
    };
  },
};
