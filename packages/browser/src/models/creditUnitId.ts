// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `cun_` and base62. */
export type CreditUnitId = string;

/** Converts `CreditUnitId` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreditUnitIdSerializer = {
  parse(json: any, path = "$"): CreditUnitId {
    return decodeString(json, path);
  },

  serialize(value: CreditUnitId): any {
    return value;
  },
};
