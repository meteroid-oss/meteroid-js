// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** A reason to offer the customer, in the tenant's order. */
export interface CancellationReason {
  id: string;
  label: string;
}

/** Converts `CancellationReason` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellationReasonSerializer = {
  parse(json: any, path = "$"): CancellationReason {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "label"]),
      id: decodeString(json["id"], path, "id"),
      label: decodeString(json["label"], path, "label"),
    };
  },

  serialize(value: CancellationReason): any {
    return {
      ...extraProperties(value, ["id", "label"]),
      id: value.id,
      label: value.label,
    };
  },
};
