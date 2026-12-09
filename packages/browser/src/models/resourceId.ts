// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `res_` and base62. */
export type ResourceId = string;

/** Converts `ResourceId` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResourceIdSerializer = {
  parse(json: any, path = "$"): ResourceId {
    return decodeString(json, path);
  },

  serialize(value: ResourceId): any {
    return value;
  },
};
