// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** An amount in minor units of its currency. */
export interface Money {
  /** In minor units: `4900` is 49.00. */
  amount: number;
  /** ISO 4217. */
  currency: string;
}

/** Converts `Money` values from (`parse`) and to (`serialize`) their JSON form. */
export const MoneySerializer = {
  parse(json: any, path = "$"): Money {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "currency"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      currency: decodeString(json["currency"], path, "currency"),
    };
  },

  serialize(value: Money): any {
    return {
      ...extraProperties(value, ["amount", "currency"]),
      amount: value.amount,
      currency: value.currency,
    };
  },
};
