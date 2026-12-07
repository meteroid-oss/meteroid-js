// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type TrialAwaitsDecision,
  TrialAwaitsDecisionSerializer,
} from "./trialAwaitsDecision.js";
import { type TrialCancels, TrialCancelsSerializer } from "./trialCancels.js";
import { type TrialConverts, TrialConvertsSerializer } from "./trialConverts.js";
import { type TrialSwitches, TrialSwitchesSerializer } from "./trialSwitches.js";

export interface TrialAtEndConvert extends TrialConverts {
  type: "convert";
}
export interface TrialAtEndDecide extends TrialAwaitsDecision {
  type: "decide";
}
export interface TrialAtEndCancel extends TrialCancels {
  type: "cancel";
}
export interface TrialAtEndSwitch extends TrialSwitches {
  type: "switch";
}

/**
 * What a trial's end does: `convert` billing starts; `decide` nothing is billed until the trial
 * is ended, extended or cancelled; `cancel` the subscription ends; `switch` it moves to a plan.
 */
export type TrialAtEnd =
  | TrialAtEndConvert
  | TrialAtEndDecide
  | TrialAtEndCancel
  | TrialAtEndSwitch;

/** Converts `TrialAtEnd` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialAtEndSerializer = {
  parse(json: any, path = "$"): TrialAtEnd {
    decodeObject(json, path);
    switch (json["type"]) {
      case "convert":
        return {
          ...TrialConvertsSerializer.parse(json, path),
          type: "convert",
        };
      case "decide":
        return {
          ...TrialAwaitsDecisionSerializer.parse(json, path),
          type: "decide",
        };
      case "cancel":
        return {
          ...TrialCancelsSerializer.parse(json, path),
          type: "cancel",
        };
      case "switch":
        return {
          ...TrialSwitchesSerializer.parse(json, path),
          type: "switch",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: TrialAtEnd): any {
    switch (value.type) {
      case "convert":
        return {
          ...TrialConvertsSerializer.serialize(value),
          type: "convert",
        };
      case "decide":
        return {
          ...TrialAwaitsDecisionSerializer.serialize(value),
          type: "decide",
        };
      case "cancel":
        return {
          ...TrialCancelsSerializer.serialize(value),
          type: "cancel",
        };
      case "switch":
        return {
          ...TrialSwitchesSerializer.serialize(value),
          type: "switch",
        };
      default:
        return value;
    }
  },
};
