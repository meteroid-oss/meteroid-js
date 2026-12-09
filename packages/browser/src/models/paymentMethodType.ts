// this file is @generated
import { decodeString } from "../decode.js";
/** What a payment method is. */
export const PaymentMethodType = {
  Card: "card",
  Transfer: "transfer",
  DirectDebitSepa: "direct_debit_sepa",
  DirectDebitAch: "direct_debit_ach",
  DirectDebitBacs: "direct_debit_bacs",
  Other: "other",
} as const;
export type PaymentMethodType =
  | (typeof PaymentMethodType)[keyof typeof PaymentMethodType]
  | (string & {});

/** Converts `PaymentMethodType` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodTypeSerializer = {
  parse(json: any, path = "$"): PaymentMethodType {
    return decodeString(json, path);
  },

  serialize(value: PaymentMethodType): any {
    return value;
  },
};
