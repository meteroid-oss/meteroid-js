// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a charge of the subscription comes from: `plan` a charge of its plan, its price the
 * plan's or overridden for this subscription; `add_on` one of its add-ons; `amendment` added to
 * this subscription beside its plan, at its creation or by an amendment.
 */
export const ChargeOrigin = {
  Plan: "plan",
  AddOn: "add_on",
  Amendment: "amendment",
} as const;
export type ChargeOrigin =
  | (typeof ChargeOrigin)[keyof typeof ChargeOrigin]
  | (string & {});

/** Converts `ChargeOrigin` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargeOriginSerializer = {
  parse(json: any, path = "$"): ChargeOrigin {
    return decodeString(json, path);
  },

  serialize(value: ChargeOrigin): any {
    return value;
  },
};
