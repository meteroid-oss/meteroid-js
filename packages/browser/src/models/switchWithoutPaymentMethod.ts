// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
/** It moves to `plan`. */
export interface SwitchWithoutPaymentMethod {
  /** The plan switched to, at its version. */
  plan: PlanRef;
  /** `switch`: names this variant of `TrialMissingPaymentMethod`. */
  type: "switch";
}

/** Converts `SwitchWithoutPaymentMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const SwitchWithoutPaymentMethodSerializer = {
  parse(json: any, path = "$"): SwitchWithoutPaymentMethod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["plan", "type"]),
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "switch")
          : "switch",
    };
  },

  serialize(value: SwitchWithoutPaymentMethod): any {
    return {
      ...extraProperties(value, ["plan", "type"]),
      plan: PlanRefSerializer.serialize(value.plan),
      type: value.type ?? "switch",
    };
  },
};
