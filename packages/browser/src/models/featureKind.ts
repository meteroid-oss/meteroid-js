// this file is @generated
import { decodeString } from "../decode.js";
/** What a feature grants: `boolean` on or off, a `value`, or a `limit` on usage. */
export const FeatureKind = {
  Boolean: "boolean",
  Value: "value",
  Limit: "limit",
} as const;
export type FeatureKind = (typeof FeatureKind)[keyof typeof FeatureKind] | (string & {});

/** Converts `FeatureKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureKindSerializer = {
  parse(json: any, path = "$"): FeatureKind {
    return decodeString(json, path);
  },

  serialize(value: FeatureKind): any {
    return value;
  },
};
