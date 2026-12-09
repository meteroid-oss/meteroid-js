// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a row sits in the order rows apply in, first to last: the feature's defaults for
 * everyone, its defaults where held, the plan, the plan version, the subscription, its add-ons,
 * the customer's override, and an override for one resource.
 */
export const EntitlementTier = {
  DefaultForEveryone: "default_for_everyone",
  Default: "default",
  Plan: "plan",
  PlanVersion: "plan_version",
  Subscription: "subscription",
  AddOn: "add_on",
  CustomerOverride: "customer_override",
  OverrideForResource: "override_for_resource",
} as const;
export type EntitlementTier =
  | (typeof EntitlementTier)[keyof typeof EntitlementTier]
  | (string & {});

/** Converts `EntitlementTier` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementTierSerializer = {
  parse(json: any, path = "$"): EntitlementTier {
    return decodeString(json, path);
  },

  serialize(value: EntitlementTier): any {
    return value;
  },
};
