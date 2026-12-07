// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a row combines with the value of the owners before it: the feature's defaults, then the
 * plan and its version, the subscription, its add-ons and the customer's overrides, in that
 * order.
 */
export const EntitlementEffect = {
  Set: "set",
  Add: "add",
  RaiseTo: "raise_to",
  CapAt: "cap_at",
} as const;
export type EntitlementEffect =
  | (typeof EntitlementEffect)[keyof typeof EntitlementEffect]
  | (string & {});

/** Converts `EntitlementEffect` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementEffectSerializer = {
  parse(json: any, path = "$"): EntitlementEffect {
    return decodeString(json, path);
  },

  serialize(value: EntitlementEffect): any {
    return value;
  },
};
