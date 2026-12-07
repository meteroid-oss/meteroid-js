// this file is @generated
import { decodeString } from "../decode.js";
/**
 * When in its period a charge bills: `advance`, at the start of the period it pays for;
 * `arrears`, at the end, for what it used.
 */
export const Billing = {
  Advance: "advance",
  Arrears: "arrears",
} as const;
export type Billing = (typeof Billing)[keyof typeof Billing] | (string & {});

/** Converts `Billing` values from (`parse`) and to (`serialize`) their JSON form. */
export const BillingSerializer = {
  parse(json: any, path = "$"): Billing {
    return decodeString(json, path);
  },

  serialize(value: Billing): any {
    return value;
  },
};
