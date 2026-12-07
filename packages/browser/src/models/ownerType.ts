// this file is @generated
import { decodeString } from "../decode.js";
/** What a row belongs to, which gives the order rows apply in. */
export const OwnerType = {
  Feature: "feature",
  FeatureEveryone: "feature_everyone",
  Plan: "plan",
  PlanVersion: "plan_version",
  AddOn: "add_on",
  Subscription: "subscription",
  Quote: "quote",
  Customer: "customer",
} as const;
export type OwnerType = (typeof OwnerType)[keyof typeof OwnerType] | (string & {});

/** Converts `OwnerType` values from (`parse`) and to (`serialize`) their JSON form. */
export const OwnerTypeSerializer = {
  parse(json: any, path = "$"): OwnerType {
    return decodeString(json, path);
  },

  serialize(value: OwnerType): any {
    return value;
  },
};
