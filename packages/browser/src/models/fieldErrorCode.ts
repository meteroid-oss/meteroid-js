// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Why a field is refused. New codes may be added without a new `Meteroid-Version`: a client
 * reads one it does not know as `invalid`.
 */
export const FieldErrorCode = {
  Required: "required",
  Invalid: "invalid",
  Unknown: "unknown",
  NotFound: "not_found",
  Archived: "archived",
  Ambiguous: "ambiguous",
  Duplicate: "duplicate",
  NotExpressible: "not_expressible",
  PresetConflict: "preset_conflict",
  WhenRefused: "when_refused",
  NotRedeemable: "not_redeemable",
  AlreadyRedeemed: "already_redeemed",
  AlreadyApplied: "already_applied",
  NotEligible: "not_eligible",
  NotApplicable: "not_applicable",
} as const;
export type FieldErrorCode =
  | (typeof FieldErrorCode)[keyof typeof FieldErrorCode]
  | (string & {});

/** Converts `FieldErrorCode` values from (`parse`) and to (`serialize`) their JSON form. */
export const FieldErrorCodeSerializer = {
  parse(json: any, path = "$"): FieldErrorCode {
    return decodeString(json, path);
  },

  serialize(value: FieldErrorCode): any {
    return value;
  },
};
