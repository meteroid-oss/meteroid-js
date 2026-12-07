// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Which subscriptions include a feature: the customer's (its value holds for the whole
 * customer), or only its resources' (it is answered per resource: name one).
 */
export const IncludedBy = {
  Customer: "customer",
  Resources: "resources",
} as const;
export type IncludedBy = (typeof IncludedBy)[keyof typeof IncludedBy] | (string & {});

/** Converts `IncludedBy` values from (`parse`) and to (`serialize`) their JSON form. */
export const IncludedBySerializer = {
  parse(json: any, path = "$"): IncludedBy {
    return decodeString(json, path);
  },

  serialize(value: IncludedBy): any {
    return value;
  },
};
