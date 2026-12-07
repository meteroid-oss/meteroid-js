// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a confirmed plan change stands: `completed` in force; `scheduled` for `effective_date`
 * (revocable by the merchant until then); `checkout_required` made once the customer pays at
 * `checkout_url`.
 */
export const PlanChangeStatus = {
  Completed: "completed",
  Scheduled: "scheduled",
  CheckoutRequired: "checkout_required",
} as const;
export type PlanChangeStatus =
  | (typeof PlanChangeStatus)[keyof typeof PlanChangeStatus]
  | (string & {});

/** Converts `PlanChangeStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangeStatusSerializer = {
  parse(json: any, path = "$"): PlanChangeStatus {
    return decodeString(json, path);
  },

  serialize(value: PlanChangeStatus): any {
    return value;
  },
};
