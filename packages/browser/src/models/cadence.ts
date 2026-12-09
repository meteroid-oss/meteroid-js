// this file is @generated
import { decodeString } from "../decode.js";
/**
 * How often a price bills: `monthly`, `quarterly`, `semiannual` (every 6 months) or `annual`.
 * Usage and one-time prices read their usage or fee whatever it is.
 */
export const Cadence = {
  Monthly: "monthly",
  Quarterly: "quarterly",
  Semiannual: "semiannual",
  Annual: "annual",
} as const;
export type Cadence = (typeof Cadence)[keyof typeof Cadence] | (string & {});

/** Converts `Cadence` values from (`parse`) and to (`serialize`) their JSON form. */
export const CadenceSerializer = {
  parse(json: any, path = "$"): Cadence {
    return decodeString(json, path);
  },

  serialize(value: Cadence): any {
    return value;
  },
};
