// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a customer's usage does once the credit it can use runs out, in the words of a feature's
 * `at_limit`: what each subscription's plan says, or for this customer always refused at zero or
 * always invoiced past it.
 */
export const UsageAtZero = {
  FollowPlan: "follow_plan",
  DenyNew: "deny_new",
  AllowAndBill: "allow_and_bill",
} as const;
export type UsageAtZero = (typeof UsageAtZero)[keyof typeof UsageAtZero] | (string & {});

/** Converts `UsageAtZero` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageAtZeroSerializer = {
  parse(json: any, path = "$"): UsageAtZero {
    return decodeString(json, path);
  },

  serialize(value: UsageAtZero): any {
    return value;
  },
};
