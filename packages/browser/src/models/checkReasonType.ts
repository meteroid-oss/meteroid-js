// this file is @generated
import { decodeString } from "../decode.js";
/** What kind of refusal it is, to decide what to do about it. */
export const CheckReasonType = {
  Denied: "denied",
  Misconfigured: "misconfigured",
  Unavailable: "unavailable",
} as const;
export type CheckReasonType =
  | (typeof CheckReasonType)[keyof typeof CheckReasonType]
  | (string & {});

/** Converts `CheckReasonType` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckReasonTypeSerializer = {
  parse(json: any, path = "$"): CheckReasonType {
    return decodeString(json, path);
  },

  serialize(value: CheckReasonType): any {
    return value;
  },
};
