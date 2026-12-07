// this file is @generated
import { decodeString } from "../decode.js";
/** What a charge becomes with the change. */
export const ChargeChangeType = {
  Added: "added",
  Changed: "changed",
  Removed: "removed",
} as const;
export type ChargeChangeType =
  | (typeof ChargeChangeType)[keyof typeof ChargeChangeType]
  | (string & {});

/** Converts `ChargeChangeType` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargeChangeTypeSerializer = {
  parse(json: any, path = "$"): ChargeChangeType {
    return decodeString(json, path);
  },

  serialize(value: ChargeChangeType): any {
    return value;
  },
};
