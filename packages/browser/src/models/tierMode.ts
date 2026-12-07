// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How a tiered price reads its tiers: `graduated`, each unit at the price of the tier it falls
 * in; `volume`, every unit at the price of the tier the whole quantity falls in.
 */
export const TierMode = {
  Graduated: "graduated",
  Volume: "volume",
} as const;
export type TierMode = (typeof TierMode)[keyof typeof TierMode] | (string & {});

/** Converts `TierMode` values from (`parse`) and to (`serialize`) their JSON form. */
export const TierModeSerializer = {
  parse(json: any, path = "$"): TierMode {
    return decodeString(json, path);
  },

  serialize(value: TierMode): any {
    return value;
  },
};
