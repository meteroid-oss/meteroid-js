// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Its opening invoice is issued and it turns active once paid. */
export interface AwaitPayment {
  /** `await_payment`: names this variant of `TrialMissingPaymentMethod`. */
  type: "await_payment";
}

/** Converts `AwaitPayment` values from (`parse`) and to (`serialize`) their JSON form. */
export const AwaitPaymentSerializer = {
  parse(json: any, path = "$"): AwaitPayment {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "await_payment")
          : "await_payment",
    };
  },

  serialize(value: AwaitPayment): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "await_payment",
    };
  },
};
