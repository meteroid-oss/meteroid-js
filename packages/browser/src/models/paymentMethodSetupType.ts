// this file is @generated
import { decodeString } from "../decode.js";
/** What a customer sets up: a card, or a direct debit mandate on their bank account. */
export const PaymentMethodSetupType = {
  Card: "card",
  DirectDebit: "direct_debit",
} as const;
export type PaymentMethodSetupType =
  | (typeof PaymentMethodSetupType)[keyof typeof PaymentMethodSetupType]
  | (string & {});

/** Converts `PaymentMethodSetupType` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodSetupTypeSerializer = {
  parse(json: any, path = "$"): PaymentMethodSetupType {
    return decodeString(json, path);
  },

  serialize(value: PaymentMethodSetupType): any {
    return value;
  },
};
