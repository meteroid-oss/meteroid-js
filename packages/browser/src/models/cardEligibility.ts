// this file is @generated
import { decodeString } from "../decode.js";
/** Where a card of a pricing page stands for the customer reading it. */
export const CardEligibility = {
  Current: "current",
  Upgrade: "upgrade",
  Downgrade: "downgrade",
} as const;
export type CardEligibility =
  | (typeof CardEligibility)[keyof typeof CardEligibility]
  | (string & {});

/** Converts `CardEligibility` values from (`parse`) and to (`serialize`) their JSON form. */
export const CardEligibilitySerializer = {
  parse(json: any, path = "$"): CardEligibility {
    return decodeString(json, path);
  },

  serialize(value: CardEligibility): any {
    return value;
  },
};
