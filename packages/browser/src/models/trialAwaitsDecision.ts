// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * Nothing is billed at the trial's end: its access goes on until the trial is ended
 * (`…/trial/end`), extended or the subscription cancelled.
 */
export interface TrialAwaitsDecision {
  /** `decide`: names this variant of `TrialAtEnd`. */
  type: "decide";
}

/** Converts `TrialAwaitsDecision` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialAwaitsDecisionSerializer = {
  parse(json: any, path = "$"): TrialAwaitsDecision {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "decide")
          : "decide",
    };
  },

  serialize(value: TrialAwaitsDecision): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "decide",
    };
  },
};
