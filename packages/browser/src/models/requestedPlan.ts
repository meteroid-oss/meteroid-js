// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
/** A plan asked for, or a trial of it. */
export interface RequestedPlan {
  id: string;
  plan: PlanRef;
  trialDays?: number | undefined;
  /** `plan`: names this variant of `FeatureRequestItem`. */
  type: "plan";
}

/** Converts `RequestedPlan` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestedPlanSerializer = {
  parse(json: any, path = "$"): RequestedPlan {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "plan", "trial_days", "type"]),
      id: decodeString(json["id"], path, "id"),
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "plan")
          : "plan",
    };
  },

  serialize(value: RequestedPlan): any {
    return {
      ...extraProperties(value, ["id", "plan", "trialDays", "type"]),
      id: value.id,
      plan: PlanRefSerializer.serialize(value.plan),
      trial_days: value.trialDays,
      type: value.type ?? "plan",
    };
  },
};
