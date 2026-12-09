// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DiscardReason, DiscardReasonSerializer } from "./discardReason.js";
import {
  type EntitlementEffect,
  EntitlementEffectSerializer,
} from "./entitlementEffect.js";
import { type EntitlementId, EntitlementIdSerializer } from "./entitlementId.js";
import { type EntitlementOwner, EntitlementOwnerSerializer } from "./entitlementOwner.js";
import { type EntitlementTier, EntitlementTierSerializer } from "./entitlementTier.js";
import { type EntitlementValue, EntitlementValueSerializer } from "./entitlementValue.js";
/** A row's part in a level's value. */
export interface Contribution {
  condition?: { [key: string]: string[] } | undefined;
  discarded?: DiscardReason | undefined;
  effect: EntitlementEffect;
  entitlement: EntitlementId;
  owner: EntitlementOwner;
  /** The row gives its limit a policy of its own. */
  policyOverride: boolean;
  /** An add-on's instances bought; 1 for other rows. */
  quantity: number;
  /** The value once this row applied; absent when it changed nothing (`discarded`). */
  running?: EntitlementValue | undefined;
  tier: EntitlementTier;
  /**
   * A limit per unit of a managed quantity: the units the deciding subscription holds, which
   * multiply `value` (`running` is the product).
   */
  units?: number | undefined;
  value: EntitlementValue;
}

/** Converts `Contribution` values from (`parse`) and to (`serialize`) their JSON form. */
export const ContributionSerializer = {
  parse(json: any, path = "$"): Contribution {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "condition",
        "discarded",
        "effect",
        "entitlement",
        "owner",
        "policy_override",
        "quantity",
        "running",
        "tier",
        "units",
        "value",
      ]),
      condition:
        json["condition"] != null
          ? decodeMap(
              json["condition"],
              path,
              "condition",
              (entry: any, p: string, key: string) =>
                decodeList(entry, p, key, (item: any, p: string, i: number) =>
                  decodeString(item, p, i)
                )
            )
          : undefined,
      discarded:
        json["discarded"] != null
          ? DiscardReasonSerializer.parse(
              json["discarded"],
              decodePath(path, "discarded")
            )
          : undefined,
      effect: EntitlementEffectSerializer.parse(
        json["effect"],
        decodePath(path, "effect")
      ),
      entitlement: EntitlementIdSerializer.parse(
        json["entitlement"],
        decodePath(path, "entitlement")
      ),
      owner: EntitlementOwnerSerializer.parse(json["owner"], decodePath(path, "owner")),
      policyOverride: decodeBoolean(json["policy_override"], path, "policy_override"),
      quantity: decodeInteger(json["quantity"], path, "quantity"),
      running:
        json["running"] != null
          ? EntitlementValueSerializer.parse(json["running"], decodePath(path, "running"))
          : undefined,
      tier: EntitlementTierSerializer.parse(json["tier"], decodePath(path, "tier")),
      units:
        json["units"] != null ? decodeInteger(json["units"], path, "units") : undefined,
      value: EntitlementValueSerializer.parse(json["value"], decodePath(path, "value")),
    };
  },

  serialize(value: Contribution): any {
    return {
      ...extraProperties(value, [
        "condition",
        "discarded",
        "effect",
        "entitlement",
        "owner",
        "policyOverride",
        "quantity",
        "running",
        "tier",
        "units",
        "value",
      ]),
      condition: value.condition,
      discarded:
        value.discarded != null
          ? DiscardReasonSerializer.serialize(value.discarded)
          : undefined,
      effect: EntitlementEffectSerializer.serialize(value.effect),
      entitlement: EntitlementIdSerializer.serialize(value.entitlement),
      owner: EntitlementOwnerSerializer.serialize(value.owner),
      policy_override: value.policyOverride,
      quantity: value.quantity,
      running:
        value.running != null
          ? EntitlementValueSerializer.serialize(value.running)
          : undefined,
      tier: EntitlementTierSerializer.serialize(value.tier),
      units: value.units,
      value: EntitlementValueSerializer.serialize(value.value),
    };
  },
};
