// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CheckReason, CheckReasonSerializer } from "./checkReason.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type LevelExplain, LevelExplainSerializer } from "./levelExplain.js";
import { type LevelKind, LevelKindSerializer } from "./levelKind.js";
import { type LevelResource, LevelResourceSerializer } from "./levelResource.js";
import { type ResourceTypeRef, ResourceTypeRefSerializer } from "./resourceTypeRef.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** A level, as checked: the customer as a whole, or the resource the check names. */
export interface CheckLevel {
  allowed: boolean;
  /** The subscription whose value applies here, when several include the feature. */
  decidingSubscription?: SubscriptionRef | undefined;
  explain?: LevelExplain | undefined;
  /** Past the limit of a level that allows usage past it and bills it. */
  inOverage: boolean;
  level: LevelKind;
  limit?: string | undefined;
  nearLimit: boolean;
  /**
   * The level the feature applies per (`applies_per`, else the customer): its value is the
   * feature's. The other levels can only cap it.
   */
  primary: boolean;
  reason?: CheckReason | undefined;
  /**
   * A limit counted from credits: the credit in its unit the deciding subscription can spend
   * (its own and credit of no subscription, restricted to no product or to the feature's),
   * never below 0.
   */
  remaining?: string | undefined;
  resetAt?: Date | undefined;
  /** With `level: resource_type`: the resource this level is for. */
  resource?: LevelResource | undefined;
  /** With `level: resource_type`. */
  resourceType?: ResourceTypeRef | undefined;
  used?: string | undefined;
  value?: EntitlementValue | undefined;
}

/** Converts `CheckLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckLevelSerializer = {
  parse(json: any, path = "$"): CheckLevel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "allowed",
        "deciding_subscription",
        "explain",
        "in_overage",
        "level",
        "limit",
        "near_limit",
        "primary",
        "reason",
        "remaining",
        "reset_at",
        "resource",
        "resource_type",
        "used",
        "value",
      ]),
      allowed: decodeBoolean(json["allowed"], path, "allowed"),
      decidingSubscription:
        json["deciding_subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["deciding_subscription"],
              decodePath(path, "deciding_subscription")
            )
          : undefined,
      explain:
        json["explain"] != null
          ? LevelExplainSerializer.parse(json["explain"], decodePath(path, "explain"))
          : undefined,
      inOverage: decodeBoolean(json["in_overage"], path, "in_overage"),
      level: LevelKindSerializer.parse(json["level"], decodePath(path, "level")),
      limit:
        json["limit"] != null ? decodeString(json["limit"], path, "limit") : undefined,
      nearLimit: decodeBoolean(json["near_limit"], path, "near_limit"),
      primary: decodeBoolean(json["primary"], path, "primary"),
      reason:
        json["reason"] != null
          ? CheckReasonSerializer.parse(json["reason"], decodePath(path, "reason"))
          : undefined,
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : undefined,
      resetAt:
        json["reset_at"] != null
          ? decodeDateTime(json["reset_at"], path, "reset_at")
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
    };
  },

  serialize(value: CheckLevel): any {
    return {
      ...extraProperties(value, [
        "allowed",
        "decidingSubscription",
        "explain",
        "inOverage",
        "level",
        "limit",
        "nearLimit",
        "primary",
        "reason",
        "remaining",
        "resetAt",
        "resource",
        "resourceType",
        "used",
        "value",
      ]),
      allowed: value.allowed,
      deciding_subscription:
        value.decidingSubscription != null
          ? SubscriptionRefSerializer.serialize(value.decidingSubscription)
          : undefined,
      explain:
        value.explain != null
          ? LevelExplainSerializer.serialize(value.explain)
          : undefined,
      in_overage: value.inOverage,
      level: LevelKindSerializer.serialize(value.level),
      limit: value.limit,
      near_limit: value.nearLimit,
      primary: value.primary,
      reason:
        value.reason != null ? CheckReasonSerializer.serialize(value.reason) : undefined,
      remaining: value.remaining,
      reset_at: value.resetAt,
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
    };
  },
};
