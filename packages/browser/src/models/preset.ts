// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Shorthand filling `quantity` and `timing`; an explicit one contradicting it is refused
 * (`preset_conflict`). `flat_fee`, `seats` and `usage_levels` bill in advance, `usage` in
 * arrears, `one_time` once; a `credit_pack`'s price buys its `grant`. In responses, a hint.
 */
export const Preset = {
  FlatFee: "flat_fee",
  Seats: "seats",
  Usage: "usage",
  UsageLevels: "usage_levels",
  OneTime: "one_time",
  CreditPack: "credit_pack",
} as const;
export type Preset = (typeof Preset)[keyof typeof Preset] | (string & {});

/** Converts `Preset` values from (`parse`) and to (`serialize`) their JSON form. */
export const PresetSerializer = {
  parse(json: any, path = "$"): Preset {
    return decodeString(json, path);
  },

  serialize(value: Preset): any {
    return value;
  },
};
