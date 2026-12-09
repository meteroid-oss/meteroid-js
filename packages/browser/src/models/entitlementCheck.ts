// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type CheckHint, CheckHintSerializer } from "./checkHint.js";
import { type CheckLevel, CheckLevelSerializer } from "./checkLevel.js";
import { type CheckReason, CheckReasonSerializer } from "./checkReason.js";
import { type CheckReasonType, CheckReasonTypeSerializer } from "./checkReasonType.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
import { type FeatureRef, FeatureRefSerializer } from "./featureRef.js";
import {
  type SpendLimitReached,
  SpendLimitReachedSerializer,
} from "./spendLimitReached.js";
import { type UsageSource, UsageSourceSerializer } from "./usageSource.js";
/** Whether the customer may use `requested` more of a feature now: every level must allow. */
export interface EntitlementCheck {
  allowed: boolean;
  /**
   * When the usage the answer uses was counted: now, or, while usage cannot be read, the
   * last live count (`usage_source: live`).
   */
  asOf: Date;
  /**
   * Attributes the request asserted that the stored resource holds other values of: the
   * stored ones were used.
   */
  attributesIgnored: string[];
  feature: FeatureRef;
  hint?: CheckHint | undefined;
  /** The request goes past a limit that allows usage past it and bills it: allowed, and billed. */
  inOverage: boolean;
  /** The primary level first. */
  levels: CheckLevel[];
  limit?: string | undefined;
  /**
   * A level is within 5% of a limit that refuses, or past it: check before every use, and do
   * not cache an answer that allows.
   */
  nearLimit: boolean;
  /** Absent when allowed. */
  reason?: CheckReason | undefined;
  reasonType?: CheckReasonType | undefined;
  /**
   * Left before the limit, not counting its grace; on a limit counted from credits, the
   * balance `requested` (in credits) is weighed against.
   */
  remaining?: string | undefined;
  /**
   * When a refusal may lift: the latest reset among the refusing levels when each is a limit
   * that resets, or 30 seconds ahead when usage could not be read.
   */
  retryAt?: Date | undefined;
  /**
   * The customer's spend limits whose usage charges reached their amount. They never make
   * the check refuse: stopping usage at a limit whose `action` is `stop` is up to you.
   */
  spendLimitsReached?: SpendLimitReached[] | undefined;
  usageSource: UsageSource;
  /**
   * `used`, `limit` and `remaining` are the refusing level's, else the primary level's; absent
   * without a limit.
   */
  used?: string | undefined;
  /** The primary level's value, capped by the other levels. */
  value?: EntitlementValue | undefined;
  /** `usage_unavailable`: a level's usage could not be read, its `used` is absent. */
  warnings: string[];
}

/** Converts `EntitlementCheck` values from (`parse`) and to (`serialize`) their JSON form. */
export const EntitlementCheckSerializer = {
  parse(json: any, path = "$"): EntitlementCheck {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "allowed",
        "as_of",
        "attributes_ignored",
        "feature",
        "hint",
        "in_overage",
        "levels",
        "limit",
        "near_limit",
        "reason",
        "reason_type",
        "remaining",
        "retry_at",
        "spend_limits_reached",
        "usage_source",
        "used",
        "value",
        "warnings",
      ]),
      allowed: decodeBoolean(json["allowed"], path, "allowed"),
      asOf: decodeDateTime(json["as_of"], path, "as_of"),
      attributesIgnored: decodeList(
        json["attributes_ignored"],
        path,
        "attributes_ignored",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      feature: FeatureRefSerializer.parse(json["feature"], decodePath(path, "feature")),
      hint:
        json["hint"] != null
          ? CheckHintSerializer.parse(json["hint"], decodePath(path, "hint"))
          : undefined,
      inOverage: decodeBoolean(json["in_overage"], path, "in_overage"),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) =>
          CheckLevelSerializer.parse(item, decodePath(p, i))
      ),
      limit:
        json["limit"] != null ? decodeString(json["limit"], path, "limit") : undefined,
      nearLimit: decodeBoolean(json["near_limit"], path, "near_limit"),
      reason:
        json["reason"] != null
          ? CheckReasonSerializer.parse(json["reason"], decodePath(path, "reason"))
          : undefined,
      reasonType:
        json["reason_type"] != null
          ? CheckReasonTypeSerializer.parse(
              json["reason_type"],
              decodePath(path, "reason_type")
            )
          : undefined,
      remaining:
        json["remaining"] != null
          ? decodeString(json["remaining"], path, "remaining")
          : undefined,
      retryAt:
        json["retry_at"] != null
          ? decodeDateTime(json["retry_at"], path, "retry_at")
          : undefined,
      spendLimitsReached:
        json["spend_limits_reached"] != null
          ? decodeList(
              json["spend_limits_reached"],
              path,
              "spend_limits_reached",
              (item: any, p: string, i: number) =>
                SpendLimitReachedSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      usageSource: UsageSourceSerializer.parse(
        json["usage_source"],
        decodePath(path, "usage_source")
      ),
      used: json["used"] != null ? decodeString(json["used"], path, "used") : undefined,
      value:
        json["value"] != null
          ? EntitlementValueSerializer.parse(json["value"], decodePath(path, "value"))
          : undefined,
      warnings: decodeList(
        json["warnings"],
        path,
        "warnings",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
    };
  },

  serialize(value: EntitlementCheck): any {
    return {
      ...extraProperties(value, [
        "allowed",
        "asOf",
        "attributesIgnored",
        "feature",
        "hint",
        "inOverage",
        "levels",
        "limit",
        "nearLimit",
        "reason",
        "reasonType",
        "remaining",
        "retryAt",
        "spendLimitsReached",
        "usageSource",
        "used",
        "value",
        "warnings",
      ]),
      allowed: value.allowed,
      as_of: value.asOf,
      attributes_ignored: value.attributesIgnored,
      feature: FeatureRefSerializer.serialize(value.feature),
      hint: value.hint != null ? CheckHintSerializer.serialize(value.hint) : undefined,
      in_overage: value.inOverage,
      levels: value.levels.map((item: any) => CheckLevelSerializer.serialize(item)),
      limit: value.limit,
      near_limit: value.nearLimit,
      reason:
        value.reason != null ? CheckReasonSerializer.serialize(value.reason) : undefined,
      reason_type:
        value.reasonType != null
          ? CheckReasonTypeSerializer.serialize(value.reasonType)
          : undefined,
      remaining: value.remaining,
      retry_at: value.retryAt,
      spend_limits_reached:
        value.spendLimitsReached != null
          ? value.spendLimitsReached.map((item: any) =>
              SpendLimitReachedSerializer.serialize(item)
            )
          : undefined,
      usage_source: UsageSourceSerializer.serialize(value.usageSource),
      used: value.used,
      value:
        value.value != null
          ? EntitlementValueSerializer.serialize(value.value)
          : undefined,
      warnings: value.warnings,
    };
  },
};
