// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
/**
 * Usage priced in a credit unit: the line's money amounts carry only what the customer's
 * credits did not cover, billed at `rate`.
 */
export interface LineCredits {
  /** The credit the line's usage consumed, in 10^-`precision` credit. */
  consumed: number;
  /** Of `consumed`, what the customer's credits paid. */
  covered: number;
  /** The credit unit the usage is priced in. */
  creditUnit: CreditUnitRef;
  /** Credit amounts are integers in 10^-precision credit. */
  precision: number;
  /** The currency's major units per credit. */
  rate: string;
  /** Credits per usage unit. */
  unitPrice?: string | undefined;
}

/** Converts `LineCredits` values from (`parse`) and to (`serialize`) their JSON form. */
export const LineCreditsSerializer = {
  parse(json: any, path = "$"): LineCredits {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "consumed",
        "covered",
        "credit_unit",
        "precision",
        "rate",
        "unit_price",
      ]),
      consumed: decodeInteger(json["consumed"], path, "consumed"),
      covered: decodeInteger(json["covered"], path, "covered"),
      creditUnit: CreditUnitRefSerializer.parse(
        json["credit_unit"],
        decodePath(path, "credit_unit")
      ),
      precision: decodeInteger(json["precision"], path, "precision"),
      rate: decodeString(json["rate"], path, "rate"),
      unitPrice:
        json["unit_price"] != null
          ? decodeString(json["unit_price"], path, "unit_price")
          : undefined,
    };
  },

  serialize(value: LineCredits): any {
    return {
      ...extraProperties(value, [
        "consumed",
        "covered",
        "creditUnit",
        "precision",
        "rate",
        "unitPrice",
      ]),
      consumed: value.consumed,
      covered: value.covered,
      credit_unit: CreditUnitRefSerializer.serialize(value.creditUnit),
      precision: value.precision,
      rate: value.rate,
      unit_price: value.unitPrice,
    };
  },
};
