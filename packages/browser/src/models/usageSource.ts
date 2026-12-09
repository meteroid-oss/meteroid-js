// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where the usage came from: `read` when checking, or `live`: kept up to date as usage events
 * arrive (a plan feature). A credit balance read is the balance as invoiced, before the usage
 * not invoiced yet; a live one takes that usage out.
 */
export const UsageSource = {
  Read: "read",
  Live: "live",
} as const;
export type UsageSource = (typeof UsageSource)[keyof typeof UsageSource] | (string & {});

/** Converts `UsageSource` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageSourceSerializer = {
  parse(json: any, path = "$"): UsageSource {
    return decodeString(json, path);
  },

  serialize(value: UsageSource): any {
    return value;
  },
};
