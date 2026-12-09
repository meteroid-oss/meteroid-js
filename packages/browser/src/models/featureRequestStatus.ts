// this file is @generated
import { decodeString } from "../decode.js";

export const FeatureRequestStatus = {
  Open: "open",
  Accepted: "accepted",
  Declined: "declined",
} as const;
export type FeatureRequestStatus =
  | (typeof FeatureRequestStatus)[keyof typeof FeatureRequestStatus]
  | (string & {});

/** Converts `FeatureRequestStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureRequestStatusSerializer = {
  parse(json: any, path = "$"): FeatureRequestStatus {
    return decodeString(json, path);
  },

  serialize(value: FeatureRequestStatus): any {
    return value;
  },
};
