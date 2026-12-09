// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `ofr_` and base62. */
export type OfferId = string;

/** Converts `OfferId` values from (`parse`) and to (`serialize`) their JSON form. */
export const OfferIdSerializer = {
  parse(json: any, path = "$"): OfferId {
    return decodeString(json, path);
  },

  serialize(value: OfferId): any {
    return value;
  },
};
