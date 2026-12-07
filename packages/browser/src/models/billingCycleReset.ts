// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** At each renewal of the subscription. */
export interface BillingCycleReset {
  /** `billing_cycle`: names this variant of `Reset`. */
  type: "billing_cycle";
}

/** Converts `BillingCycleReset` values from (`parse`) and to (`serialize`) their JSON form. */
export const BillingCycleResetSerializer = {
  parse(json: any, path = "$"): BillingCycleReset {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "billing_cycle")
          : "billing_cycle",
    };
  },

  serialize(value: BillingCycleReset): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "billing_cycle",
    };
  },
};
