// this file is @generated
import { decodeString } from "../decode.js";
/** An id in its prefixed form, `bm_` and base62. */
export type BillableMetricId = string;

/** Converts `BillableMetricId` values from (`parse`) and to (`serialize`) their JSON form. */
export const BillableMetricIdSerializer = {
  parse(json: any, path = "$"): BillableMetricId {
    return decodeString(json, path);
  },

  serialize(value: BillableMetricId): any {
    return value;
  },
};
