// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CheckReason, CheckReasonSerializer } from "./checkReason.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
import { type Origin, OriginSerializer } from "./origin.js";
import { type Policy, PolicySerializer } from "./policy.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
import { type UsageWindow, UsageWindowSerializer } from "./usageWindow.js";
/** A feature at one level: the customer as a whole, or the resource the request names. */
export interface EntitlementLevel {
  /** The subscription whose value applies here, when several include the feature. */
  decidingSubscription?: SubscriptionRef | undefined;
  level: LevelKind;
  origin?: Origin | undefined;
  /** A limit's policy: the feature's, or the one a `set` row gives in its place. */
  policy?: Policy | undefined;
  /**
   * The level the feature applies per (`applies_per`, else the customer): its value is the
   * feature's, and none there means not entitled. The other levels can only cap it.
   */
  primary: boolean;
  /** `resource_required` or `not_subscribed`. */
  reason?: CheckReason | undefined;
  /**
   * A limit counted from credits that is `on`: the credit in its unit the deciding
   * subscription can spend, never below 0.
   */
  remaining?: string | undefined;
  /** With `level: resource_type`: the resource this level is for. */
  resource?: LevelResource | undefined;
  /** With `level: resource_type`. */
  resourceType?: ResourceTypeRef | undefined;
  /**
   * A limit's usage: the count your app reported, or the metric's events for this level over
   * `window`. Absent when it could not be read (warning `usage_unavailable`).
   */
  used?: string | undefined;
  /**
   * Absent on the primary level: not entitled (`reason` tells when a resource is needed).
   * Absent on another level: nothing caps the value there.
   */
  value?: EntitlementValue | undefined;
  window?: UsageWindow | undefined;
}

/** Converts `EntitlementLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementLevelSerializer = {
  parse(json: any, path = "$"): EntitlementLevel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "deciding_subscription",
        "level",
        "origin",
        "policy",
        "primary",
        "reason",
        "remaining",
        "resource",
        "resource_type",
        "used",
        "value",
        "window",
      ]),
      decidingSubscription:
        json["deciding_subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["deciding_subscription"],
              decodePath(path, "deciding_subscription")
            )
          : undefined,
      level: LevelKindSerializer.parse(json["level"], decodePath(path, "level")),
      origin:
        json["origin"] != null
          ? OriginSerializer.parse(json["origin"], decodePath(path, "origin"))
          : undefined,
      policy:
        json["policy"] != null
          ? PolicySerializer.parse(json["policy"], decodePath(path, "policy"))
          : undefined,
      primary: decodeBoolean(json["primary"], path, "primary"),
      reason:
        json["reason"] != null
          ? CheckReasonSerializer.parse(json["reason"], decodePath(path, "reason"))
          : undefined,
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : undefined,
      resource:
        json["resource"] != null
          ? LevelResourceSerializer.parse(json["resource"], decodePath(path, "resource"))
          : undefined,
      resourceType:
        json["resource_type"] != null
          ? ResourceTypeRefSerializer.parse(
              json["resource_type"],
              decodePath(path, "resource_type")
            )
          : undefined,
      used: json["used"] != null ? decodeString(json["used"], path, "used") : undefined,
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : undefined,
      window:
        json["window"] != null
          ? UsageWindowSerializer.parse(json["window"], decodePath(path, "window"))
          : undefined,
    };
  },

  serialize(value: EntitlementLevel): any {
    return {
      ...extraProperties(value, [
        "decidingSubscription",
        "level",
        "origin",
        "policy",
        "primary",
        "reason",
        "remaining",
        "resource",
        "resourceType",
        "used",
        "value",
        "window",
      ]),
      deciding_subscription:
        value.decidingSubscription != null
          ? SubscriptionRefSerializer.serialize(value.decidingSubscription)
          : undefined,
      level: LevelKindSerializer.serialize(value.level),
      origin: value.origin != null ? OriginSerializer.serialize(value.origin) : undefined,
      policy: value.policy != null ? PolicySerializer.serialize(value.policy) : undefined,
      primary: value.primary,
      reason:
        value.reason != null ? CheckReasonSerializer.serialize(value.reason) : undefined,
      remaining: value.remaining,
      resource:
        value.resource != null
          ? LevelResourceSerializer.serialize(value.resource)
          : undefined,
      resource_type:
        value.resourceType != null
          ? ResourceTypeRefSerializer.serialize(value.resourceType)
          : undefined,
      used: value.used,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : undefined,
      window:
        value.window != null ? UsageWindowSerializer.serialize(value.window) : undefined,
    };
  },
};
