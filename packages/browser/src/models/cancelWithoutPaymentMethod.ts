// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** It ends with the trial, nothing invoiced. */
export interface CancelWithoutPaymentMethod {
  /** `cancel`: names this variant of `TrialMissingPaymentMethod`. */
  type: "cancel";
}

/** Converts `CancelWithoutPaymentMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancelWithoutPaymentMethodSerializer = {
  parse(json: any, path = "$"): CancelWithoutPaymentMethod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "cancel")
          : "cancel",
    };
  },

  serialize(value: CancelWithoutPaymentMethod): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "cancel",
    };
  },
};
