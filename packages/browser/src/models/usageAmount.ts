// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
/** An amount in minor units of its currency, or of its credit unit for usage priced in credit. */
export interface UsageAmount {
  /** In minor units of `currency`, or of `credit_unit`. */
  amount: number;
  /** The credit unit; what credit leaves uncovered is invoiced in money, not counted here. */
  creditUnit?: CreditUnitRef | undefined;
  /** ISO 4217, for an amount in money; absent beside `credit_unit`. */
  currency?: string | undefined;
}

/** Converts `UsageAmount` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageAmountSerializer = {
  parse(json: any, path = "$"): UsageAmount {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "credit_unit", "currency"]),
      amount: decodeInteger(json["amount"], path, "amount"),
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
    };
  },

  serialize(value: UsageAmount): any {
    return {
      ...extraProperties(value, ["amount", "creditUnit", "currency"]),
      amount: value.amount,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      currency: value.currency,
    };
  },
};
