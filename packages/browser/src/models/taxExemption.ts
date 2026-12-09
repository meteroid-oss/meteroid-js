// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why a tax applies at no rate: `reverse_charge`, the tax is due by the customer;
 * `tax_exempt`, the customer is exempt; `not_registered`, no tax applied and no reason is known
 * (no country, tax resolved outside Meteroid…); `export`, sold outside the seller's territory;
 * `no_vat_territory`, taxable where VAT does not apply in the seller's own territory.
 */
export const TaxExemption = {
  ReverseCharge: "reverse_charge",
  TaxExempt: "tax_exempt",
  NotRegistered: "not_registered",
  Export: "export",
  NoVatTerritory: "no_vat_territory",
} as const;
export type TaxExemption =
  | (typeof TaxExemption)[keyof typeof TaxExemption]
  | (string & {});

/** Converts `TaxExemption` values from (`parse`) and to (`serialize`) their JSON form. */
export const TaxExemptionSerializer = {
  parse(json: any, path = "$"): TaxExemption {
    return decodeString(json, path);
  },

  serialize(value: TaxExemption): any {
    return value;
  },
};
