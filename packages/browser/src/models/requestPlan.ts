// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";

export interface RequestPlan {
  /** The plan, by code or id. */
  plan: string;
  /** Asks for a trial of so many days (1 to 365). */
  trialDays?: number | null | undefined;
  /** `plan`: names this variant of `CreateFeatureRequestItem`. */
  type: "plan";
}

/** Converts `RequestPlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestPlanSerializer = {
  parse(json: any, path = "$"): RequestPlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["plan", "trial_days", "type"]),
      plan: decodeString(json["plan"], path, "plan"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : json["trial_days"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "plan")
          : "plan",
    };
  },

  serialize(value: RequestPlan): any {
    return {
      ...extraProperties(value, ["plan", "trialDays", "type"]),
      plan: value.plan,
      trial_days: value.trialDays,
      type: value.type ?? "plan",
    };
  },
};
