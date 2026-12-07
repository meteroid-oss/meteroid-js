// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** A subscription including the feature at the level, with the value its rows give there. */
export interface DecidingCandidate {
  /** The resource it is for; absent for a subscription of the customer as a whole. */
  resource?: LevelResource | undefined;
  subscription: SubscriptionRef;
  value?: EntitlementValue | undefined;
}

/** Converts `DecidingCandidate` values from (`parse`) and to (`serialize`) their JSON form. */
export const DecidingCandidateSerializer = {
  parse(json: any, path = "$"): DecidingCandidate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["resource", "subscription", "value"]),
      resource:
        json["resource"] != null
          ? LevelResourceSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      subscription: SubscriptionRefSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : undefined,
    };
  },

  serialize(value: DecidingCandidate): any {
    return {
      ...extraProperties(value, ["resource", "subscription", "value"]),
      resource:
        value.resource != null
          ? LevelResourceSerializer.serialize(value.resource)
          : undefined,
      subscription: SubscriptionRefSerializer.serialize(value.subscription),
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : undefined,
    };
  },
};
