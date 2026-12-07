// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditUnitId, CreditUnitIdSerializer } from "./creditUnitId.js";
/** A credit unit named by another resource. */
export interface CreditUnitRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: CreditUnitId;
}

/** Converts `CreditUnitRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditUnitRefSerializer = {
  parse(json: any, path = "$"): CreditUnitRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: CreditUnitIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: CreditUnitRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: CreditUnitIdSerializer.serialize(value.id),
    };
  },
};
