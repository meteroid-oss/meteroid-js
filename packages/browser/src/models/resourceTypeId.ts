// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `rty_` and base62. */
export type ResourceTypeId = string;

/** Converts `ResourceTypeId` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceTypeIdSerializer = {
  parse(json: any, path = "$"): ResourceTypeId {
    return decodeString(json, path);
  },

  serialize(value: ResourceTypeId): any {
    return value;
  },
};
