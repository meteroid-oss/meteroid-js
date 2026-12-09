// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `pf_` and base62. */
export type ProductFamilyId = string;

/** Converts `ProductFamilyId` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductFamilyIdSerializer = {
  parse(json: any, path = "$"): ProductFamilyId {
    return decodeString(json, path);
  },

  serialize(value: ProductFamilyId): any {
    return value;
  },
};
