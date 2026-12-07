// this file is @generated
import { decodeString } from "../decode.js";
/**
 * A company, or a person (B2C): a person is named by `first_name` and `last_name`, and needs a
 * billing country. `company`: a business, named by `name` (the default); `individual`: a person,
 * whose `name` is made of `first_name` and `last_name`.
 */
export const CustomerKind = {
  Company: "company",
  Individual: "individual",
} as const;
export type CustomerKind =
  | (typeof CustomerKind)[keyof typeof CustomerKind]
  | (string & {});

/** Converts `CustomerKind` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomerKindSerializer = {
  parse(json: any, path = "$"): CustomerKind {
    return decodeString(json, path);
  },

  serialize(value: CustomerKind): any {
    return value;
  },
};
