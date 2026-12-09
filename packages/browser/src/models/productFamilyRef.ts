// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ProductFamilyId, ProductFamilyIdSerializer } from "./productFamilyId.js";
/** A product family named by another resource. */
export interface ProductFamilyRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: ProductFamilyId;
}

/** Converts `ProductFamilyRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductFamilyRefSerializer = {
  parse(json: any, path = "$"): ProductFamilyRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: ProductFamilyIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: ProductFamilyRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: ProductFamilyIdSerializer.serialize(value.id),
    };
  },
};
