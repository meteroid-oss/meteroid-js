// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type ProductId, ProductIdSerializer } from "./productId.js";
/** A product named by another resource. */
export interface ProductRef {
  /** Its code; its id when the code cannot be read. */
  code: string;
  /** Its id. */
  id: ProductId;
}

/** Converts `ProductRef` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductRefSerializer = {
  parse(json: any, path = "$"): ProductRef {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["code", "id"]),
      code: decodeString(json["code"], path, "code"),
      id: ProductIdSerializer.parse(json["id"], decodePath(path, "id")),
    };
  },

  serialize(value: ProductRef): any {
    return {
      ...extraProperties(value, ["code", "id"]),
      code: value.code,
      id: ProductIdSerializer.serialize(value.id),
    };
  },
};
