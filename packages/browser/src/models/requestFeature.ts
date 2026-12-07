// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** A feature: access with no `value`, or a limit (a decimal or `unlimited`) or a value. */
export interface RequestFeature {
  /** The feature, by code or id. */
  feature: string;
  /** Asks for a trial of so many days (1 to 365). */
  trialDays?: number | null | undefined;
  /** `feature`: names this variant of `CreateFeatureRequestItem`. */
  type: "feature";
  value?: string | null | undefined;
}

/** Converts `RequestFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestFeatureSerializer = {
  parse(json: any, path = "$"): RequestFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["feature", "trial_days", "type", "value"]),
      feature: decodeString(json["feature"], path, "feature"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : json["trial_days"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "feature")
          : "feature",
      value:
        json["value"] != null
          ? decodeString(json["value"], path, "value")
          : json["value"],
    };
  },

  serialize(value: RequestFeature): any {
    return {
      ...extraProperties(value, ["feature", "trialDays", "type", "value"]),
      feature: value.feature,
      trial_days: value.trialDays,
      type: value.type ?? "feature",
      value: value.value,
    };
  },
};
