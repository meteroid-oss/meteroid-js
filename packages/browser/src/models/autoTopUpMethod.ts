// this file is @generated
import { decodeString } from "../decode.js";
/**
 * `fixed` buys `amount` each time the balance falls to the threshold; `to_target` buys back up
 * to `target`.
 */
export const AutoTopUpMethod = {
  Fixed: "fixed",
  ToTarget: "to_target",
} as const;
export type AutoTopUpMethod =
  | (typeof AutoTopUpMethod)[keyof typeof AutoTopUpMethod]
  | (string & {});

/** Converts `AutoTopUpMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpMethodSerializer = {
  parse(json: any, path = "$"): AutoTopUpMethod {
    return decodeString(json, path);
  },

  serialize(value: AutoTopUpMethod): any {
    return value;
  },
};
