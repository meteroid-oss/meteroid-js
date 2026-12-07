// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The subscription ends with the trial, nothing billed. */
export interface TrialCancels {
  /** `cancel`: names this variant of `TrialAtEnd`. */
  type: "cancel";
}

/** Converts `TrialCancels` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialCancelsSerializer = {
  parse(json: any, path = "$"): TrialCancels {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "cancel")
          : "cancel",
    };
  },

  serialize(value: TrialCancels): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "cancel",
    };
  },
};
