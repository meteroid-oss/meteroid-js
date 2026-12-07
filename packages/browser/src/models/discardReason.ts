// this file is @generated
import { decodeString } from "../decode.js";
/** Why a row changed nothing. */
export const DiscardReason = {
  ReplacedByHigherTier: "replaced_by_higher_tier",
  LostWithinTier: "lost_within_tier",
  NoEffect: "no_effect",
  NoBaseOnLevel: "no_base_on_level",
  EffectNotAllowed: "effect_not_allowed",
  ConditionNotMet: "condition_not_met",
  NotInEffect: "not_in_effect",
} as const;
export type DiscardReason =
  | (typeof DiscardReason)[keyof typeof DiscardReason]
  | (string & {});

/** Converts `DiscardReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const DiscardReasonSerializer = {
  parse(json: any, path = "$"): DiscardReason {
    return decodeString(json, path);
  },

  serialize(value: DiscardReason): any {
    return value;
  },
};
