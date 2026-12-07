// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";

export interface RequestAddOn {
  /** The add-on, by code or id. */
  addOn: string;
  /** Asks for a trial of so many days (1 to 365). */
  trialDays?: number | null | undefined;
  /** `add_on`: names this variant of `CreateFeatureRequestItem`. */
  type: "add_on";
}

/** Converts `RequestAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestAddOnSerializer = {
  parse(json: any, path = "$"): RequestAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "trial_days", "type"]),
      addOn: decodeString(json["add_on"], path, "add_on"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : json["trial_days"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "add_on")
          : "add_on",
    };
  },

  serialize(value: RequestAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "trialDays", "type"]),
      add_on: value.addOn,
      trial_days: value.trialDays,
      type: value.type ?? "add_on",
    };
  },
};
