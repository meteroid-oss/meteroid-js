// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * It converts as with a payment method, active with its opening invoice unpaid, as trials did
 * before `await_payment` existed: the trials running then and the plan trials moved to offers.
 */
export interface ConvertWithoutPaymentMethod {
  /** `convert`: names this variant of `TrialMissingPaymentMethod`. */
  type: "convert";
}

/** Converts `ConvertWithoutPaymentMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const ConvertWithoutPaymentMethodSerializer = {
  parse(json: any, path = "$"): ConvertWithoutPaymentMethod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "convert")
          : "convert",
    };
  },

  serialize(value: ConvertWithoutPaymentMethod): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "convert",
    };
  },
};
