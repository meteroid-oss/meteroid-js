// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What happens to usage no rate matches: `hold` (the default), the invoice waits until the
 * usage is rated; `ignore`, the usage is left unbilled.
 */
export const Unmatched = {
  Hold: "hold",
  Ignore: "ignore",
} as const;
export type Unmatched = (typeof Unmatched)[keyof typeof Unmatched] | (string & {});

/** Converts `Unmatched` values from (`parse`) and to (`serialize`) their JSON form. */
export const UnmatchedSerializer = {
  parse(json: any, path = "$"): Unmatched {
    return decodeString(json, path);
  },

  serialize(value: Unmatched): any {
    return value;
  },
};
