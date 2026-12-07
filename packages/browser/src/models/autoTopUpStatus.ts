// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Whether automatic top-up charges: `active` charges at the threshold; `disabled` is turned
 * off, its terms kept; `suspended` stopped after failed or reversed payments, a price increase
 * or a change of the customer's currency, or until the customer confirms terms an operator
 * changed.
 */
export const AutoTopUpStatus = {
  Active: "active",
  Disabled: "disabled",
  Suspended: "suspended",
} as const;
export type AutoTopUpStatus =
  | (typeof AutoTopUpStatus)[keyof typeof AutoTopUpStatus]
  | (string & {});

/** Converts `AutoTopUpStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpStatusSerializer = {
  parse(json: any, path = "$"): AutoTopUpStatus {
    return decodeString(json, path);
  },

  serialize(value: AutoTopUpStatus): any {
    return value;
  },
};
