// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What an item of a card prices: `base`, the fixed fees billed on the card's period, summed;
 * `per_seat`, per seat of a managed quantity; `usage`, metered usage; `one_time`, a fee billed
 * once; `credit_pack`, a pack of credit; `recurring`, a fixed fee billed on its own period.
 */
export const ExtraKind = {
  Base: "base",
  PerSeat: "per_seat",
  Usage: "usage",
  OneTime: "one_time",
  CreditPack: "credit_pack",
  Recurring: "recurring",
} as const;
export type ExtraKind = (typeof ExtraKind)[keyof typeof ExtraKind] | (string & {});

/** Converts `ExtraKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const ExtraKindSerializer = {
  parse(json: any, path = "$"): ExtraKind {
    return decodeString(json, path);
  },

  serialize(value: ExtraKind): any {
    return value;
  },
};
