// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/**
 * What the trial's end is estimated to charge first: the opening invoice billed from its end,
 * with coupons and tax as they stand and before any usage. An estimate: usage, coupons and tax
 * may change it.
 */
export interface FirstChargeEstimate {
  /** In minor units of `currency`. */
  amount: number;
  /** ISO 4217. */
  currency: string;
  /** The day it is charged: the trial's end. */
  date: string;
}

/** Converts `FirstChargeEstimate` values from (`parse`) and to (`serialize`) their JSON form. */
export const FirstChargeEstimateSerializer = {
  parse(json: any, path = "$"): FirstChargeEstimate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "currency", "date"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      currency: decodeString(json["currency"], path, "currency"),
      date: decodeString(json["date"], path, "date"),
    };
  },

  serialize(value: FirstChargeEstimate): any {
    return {
      ...extraProperties(value, ["amount", "currency", "date"]),
      amount: value.amount,
      currency: value.currency,
      date: value.date,
    };
  },
};
