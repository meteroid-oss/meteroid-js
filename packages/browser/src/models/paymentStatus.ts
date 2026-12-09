// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What is paid of an invoice: `unpaid`, `partially_paid`, `paid`; `errored`, its last payment
 * failed; `processing`, a payment is accepted by the provider, not settled yet (direct debit);
 * `carried`, below the minimum charge, owed on the customer's next invoice and paid with it.
 */
export const PaymentStatus = {
  Unpaid: "unpaid",
  PartiallyPaid: "partially_paid",
  Paid: "paid",
  Errored: "errored",
  Processing: "processing",
  Carried: "carried",
} as const;
export type PaymentStatus =
  | (typeof PaymentStatus)[keyof typeof PaymentStatus]
  | (string & {});

/** Converts `PaymentStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentStatusSerializer = {
  parse(json: any, path = "$"): PaymentStatus {
    return decodeString(json, path);
  },

  serialize(value: PaymentStatus): any {
    return value;
  },
};
