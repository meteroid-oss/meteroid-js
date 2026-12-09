// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type TaxExemption, TaxExemptionSerializer } from "./taxExemption.js";
/** One rate of the document's tax. */
export interface DocumentTax {
  /** The tax at this rate, in minor units: negative on a credit note. */
  amount: number;
  /** Why the rate is 0; absent on a tax applied. */
  exemption?: TaxExemption | undefined;
  /** The legal mention of the exemption. */
  exemptionReason?: string | undefined;
  /** As printed (`VAT 20%`). */
  name: string;
  /** A percentage as a decimal string: `"20"` is 20%. */
  rate: string;
  /** The rate's accounting code. */
  reference?: string | undefined;
  /**
   * What the rate applies to, in minor units: negative on a credit note, and where credit or
   * proration lines net below zero.
   */
  taxableAmount: number;
}

/** Converts `DocumentTax` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentTaxSerializer = {
  parse(json: any, path = "$"): DocumentTax {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "exemption",
        "exemption_reason",
        "name",
        "rate",
        "reference",
        "taxable_amount",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      exemption:
        json["exemption"] != null
          ? TaxExemptionSerializer.parse(json["exemption"], decodePath(path, "exemption"))
          : undefined,
      exemptionReason:
        json["exemption_reason"] != null
          ? decodeString(json["exemption_reason"], path, "exemption_reason")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      rate: decodeString(json["rate"], path, "rate"),
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : undefined,
      taxableAmount: decodeInteger(json["taxable_amount"], path, "taxable_amount"),
    };
  },

  serialize(value: DocumentTax): any {
    return {
      ...extraProperties(value, [
        "amount",
        "exemption",
        "exemptionReason",
        "name",
        "rate",
        "reference",
        "taxableAmount",
      ]),
      amount: value.amount,
      exemption:
        value.exemption != null
          ? TaxExemptionSerializer.serialize(value.exemption)
          : undefined,
      exemption_reason: value.exemptionReason,
      name: value.name,
      rate: value.rate,
      reference: value.reference,
      taxable_amount: value.taxableAmount,
    };
  },
};
