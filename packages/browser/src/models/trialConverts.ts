// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The subscription goes on, billed from the trial's end. */
export interface TrialConverts {
  /** `convert`: names this variant of `TrialAtEnd`. */
  type: "convert";
}

/** Converts `TrialConverts` values from (`parse`) and to (`serialize`) their JSON form. */
export const TrialConvertsSerializer = {
  parse(json: any, path = "$"): TrialConverts {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type"]),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "convert")
          : "convert",
    };
  },

  serialize(value: TrialConverts): any {
    return {
      ...extraProperties(value, ["type"]),
      type: value.type ?? "convert",
    };
  },
};
