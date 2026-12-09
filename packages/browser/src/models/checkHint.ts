// this file is @generated
import { decodeString } from "../decode.js";
/** Why an answer may not be the one meant, for a person to act on. */
export const CheckHint = {
  ResourceOmitted: "resource_omitted",
} as const;
export type CheckHint = (typeof CheckHint)[keyof typeof CheckHint] | (string & {});

/** Converts `CheckHint` values from (`parse`) and to (`serialize`) their JSON form. */
export const CheckHintSerializer = {
  parse(json: any, path = "$"): CheckHint {
    return decodeString(json, path);
  },

  serialize(value: CheckHint): any {
    return value;
  },
};
