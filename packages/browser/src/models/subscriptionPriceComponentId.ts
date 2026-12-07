// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `sub_price_` and base62. */
export type SubscriptionPriceComponentId = string;

/** Converts `SubscriptionPriceComponentId` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionPriceComponentIdSerializer = {
  parse(json: any, path = "$"): SubscriptionPriceComponentId {
    return decodeString(json, path);
  },

  serialize(value: SubscriptionPriceComponentId): any {
    return value;
  },
};
