// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The reason the customer gives. */
export interface CancellationReasonInput {
  /** What the customer wrote, at most 2000 characters. */
  comment?: string | null | undefined;
  /** One of the session's `reasons`. */
  reason: string;
}

/** Converts `CancellationReasonInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellationReasonInputSerializer = {
  parse(json: any, path = "$"): CancellationReasonInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["comment", "reason"]),
      comment:
        json["comment"] != null
          ? decodeString(json["comment"], path, "comment")
          : json["comment"],
      reason: decodeString(json["reason"], path, "reason"),
    };
  },

  serialize(value: CancellationReasonInput): any {
    return {
      ...extraProperties(value, ["comment", "reason"]),
      comment: value.comment,
      reason: value.reason,
    };
  },
};
