// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What reaching a limit does. `deny`: a check past the limit plus `grace_percent` answers refused,
 * advice your app enforces: usage it still sends is ingested and billed. `allow_and_bill`: never
 * refused, and bills nothing itself: only a price on the metric does, from its own included units.
 */
export const AtLimit = {
  Deny: "deny",
  AllowAndBill: "allow_and_bill",
  DenyNew: "deny_new",
} as const;
export type AtLimit = (typeof AtLimit)[keyof typeof AtLimit] | (string & {});

/** Converts `AtLimit` values from (`parse`) and to (`serialize`) their JSON form. */
export const AtLimitSerializer = {
  parse(json: any, path = "$"): AtLimit {
    return decodeString(json, path);
  },

  serialize(value: AtLimit): any {
    return value;
  },
};
