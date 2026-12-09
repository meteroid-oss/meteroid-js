// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a line bills: `charge`, what a charge billed; `minimum_shortfall`, what brings the
 * period up to the subscription's minimum; `credit`, credit sold, which paying the document
 * funds.
 */
export const LineKind = {
  Charge: "charge",
  MinimumShortfall: "minimum_shortfall",
  Credit: "credit",
} as const;
export type LineKind = (typeof LineKind)[keyof typeof LineKind] | (string & {});

/** Converts `LineKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const LineKindSerializer = {
  parse(json: any, path = "$"): LineKind {
    return decodeString(json, path);
  },

  serialize(value: LineKind): any {
    return value;
  },
};
