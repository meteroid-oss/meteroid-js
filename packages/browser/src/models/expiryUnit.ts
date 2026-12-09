// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What an expiry counts in: `days`, `months`, or `billing_period` (at the end of the period
 * invoiced, without a `value`).
 */
export const ExpiryUnit = {
  Days: "days",
  Months: "months",
  BillingPeriod: "billing_period",
} as const;
export type ExpiryUnit = (typeof ExpiryUnit)[keyof typeof ExpiryUnit] | (string & {});

/** Converts `ExpiryUnit` values from (`parse`) and to (`serialize`) their JSON form. */
export const ExpiryUnitSerializer = {
  parse(json: any, path = "$"): ExpiryUnit {
    return decodeString(json, path);
  },

  serialize(value: ExpiryUnit): any {
    return value;
  },
};
