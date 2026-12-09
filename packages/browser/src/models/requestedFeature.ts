// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
/** A feature asked for: access, a trial, or more of a limit. */
export interface RequestedFeature {
  /** The customer override accepting the request granted for this feature. */
  entitlementId?: string | undefined;
  feature: FeatureRef;
  id: string;
  /** A trial: the override granted ends after so many days. */
  trialDays?: number | undefined;
  /** `feature`: names this variant of `FeatureRequestItem`. */
  type: "feature";
  /** A limit (a decimal or `unlimited`) or a value; none asks for access. */
  value?: string | undefined;
}

/** Converts `RequestedFeature` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestedFeatureSerializer = {
  parse(json: any, path = "$"): RequestedFeature {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "entitlement_id",
        "feature",
        "id",
        "trial_days",
        "type",
        "value",
      ]),
      entitlementId:
        json["entitlement_id"] != null
          ? decodeString(json["entitlement_id"], path, "entitlement_id")
          : undefined,
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      id: decodeString(json["id"], path, "id"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "feature")
          : "feature",
      value:
        json["value"] != null ? decodeString(json["value"], path, "value") : undefined,
    };
  },

  serialize(value: RequestedFeature): any {
    return {
      ...extraProperties(value, [
        "entitlementId",
        "feature",
        "id",
        "trialDays",
        "type",
        "value",
      ]),
      entitlement_id: value.entitlementId,
      feature: FeatureRefSerializer.serialize(value.feature),
      id: value.id,
      trial_days: value.trialDays,
      type: value.type ?? "feature",
      value: value.value,
    };
  },
};
