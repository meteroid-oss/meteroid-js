// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where the subscription is in its life: `pending_activation` before its start, or waiting for
 * its checkout or a manual activation; `trial_active` in its trial; `active` billing;
 * `trial_expired` a free trial ended without the checkout that starts billing; `cancelled`
 * ended by a cancellation; `aborted` cancelled before it was ever active; `completed` ended on
 * its end date.
 */
export const SubscriptionStatus = {
  PendingActivation: "pending_activation",
  TrialActive: "trial_active",
  Active: "active",
  TrialExpired: "trial_expired",
  Cancelled: "cancelled",
  Aborted: "aborted",
  Completed: "completed",
} as const;
export type SubscriptionStatus =
  | (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus]
  | (string & {});

/** Converts `SubscriptionStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionStatusSerializer = {
  parse(json: any, path = "$"): SubscriptionStatus {
    return decodeString(json, path);
  },

  serialize(value: SubscriptionStatus): any {
    return value;
  },
};
