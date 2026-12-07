// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a subscription's trial stands: `active` running; `converted` billing started;
 * `cancelled` the subscription ended with it; `switched` it moved plan; `awaiting_payment`
 * converted without a payment method, billing waiting for its opening invoice's payment;
 * `awaiting_decision` ended with nothing billed until it is decided.
 */
export const TrialStatus = {
  Active: "active",
  Converted: "converted",
  Cancelled: "cancelled",
  Switched: "switched",
  AwaitingPayment: "awaiting_payment",
  AwaitingDecision: "awaiting_decision",
} as const;
export type TrialStatus = (typeof TrialStatus)[keyof typeof TrialStatus] | (string & {});

/** Converts `TrialStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialStatusSerializer = {
  parse(json: any, path = "$"): TrialStatus {
    return decodeString(json, path);
  },

  serialize(value: TrialStatus): any {
    return value;
  },
};
