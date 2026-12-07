// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `price_` and base62. */
export type PriceComponentId = string;

/** Converts `PriceComponentId` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceComponentIdSerializer = {
  parse(json: any, path = "$"): PriceComponentId {
    return decodeString(json, path);
  },

  serialize(value: PriceComponentId): any {
    return value;
  },
};
