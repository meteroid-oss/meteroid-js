// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why the check, or a level, refuses. When several apply, the first in this list is given.
 * New reasons may be added: treat an unknown one as a refusal.
 */
export const CheckReason = {
  ResourceRequired: "resource_required",
  MetricNotFound: "metric_not_found",
  NotSubscribed: "not_subscribed",
  NotEntitled: "not_entitled",
  UsageUnavailable: "usage_unavailable",
  LimitReached: "limit_reached",
  CreditExhausted: "credit_exhausted",
} as const;
export type CheckReason = (typeof CheckReason)[keyof typeof CheckReason] | (string & {});

/** Converts `CheckReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckReasonSerializer = {
  parse(json: any, path = "$"): CheckReason {
    return decodeString(json, path);
  },

  serialize(value: CheckReason): any {
    return value;
  },
};
