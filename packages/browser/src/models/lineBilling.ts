// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How the charge a line bills recurs: `recurring`, a fee every period (a rate, seats, a
 * usage level's fee); `usage`, what the period's usage billed (a level's overage); `one_time`,
 * billed once.
 */
export const LineBilling = {
  Recurring: "recurring",
  Usage: "usage",
  OneTime: "one_time",
} as const;
export type LineBilling = (typeof LineBilling)[keyof typeof LineBilling] | (string & {});

/** Converts `LineBilling` values from (`parse`) and to (`serialize`) their JSON form. */
export const LineBillingSerializer = {
  parse(json: any, path = "$"): LineBilling {
    return decodeString(json, path);
  },

  serialize(value: LineBilling): any {
    return value;
  },
};
