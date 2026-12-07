// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where a value applies: for the customer as a whole (across all its resources), or for each
 * resource of `resource_type` (per site).
 */
export const LevelKind = {
  Customer: "customer",
  ResourceType: "resource_type",
} as const;
export type LevelKind = (typeof LevelKind)[keyof typeof LevelKind] | (string & {});

/** Converts `LevelKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const LevelKindSerializer = {
  parse(json: any, path = "$"): LevelKind {
    return decodeString(json, path);
  },

  serialize(value: LevelKind): any {
    return value;
  },
};
