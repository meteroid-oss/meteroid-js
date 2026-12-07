// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/**
 * A count to come: a decrease waiting for the period's end, an increase waiting for its payment
 * or for the next period.
 */
export interface PendingQuantity {
  /** When it applies; possibly past for an increase waiting for its payment. */
  effectiveAt: Date;
  /** The count once it applies. */
  value: string;
}

/** Converts `PendingQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const PendingQuantitySerializer = {
  parse(json: any, path = "$"): PendingQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effective_at", "value"]),
      effectiveAt: decodeDateTime(json["effective_at"], path, "effective_at"),
      value: decodeString(json["value"], path, "value"),
    };
  },

  serialize(value: PendingQuantity): any {
    return {
      ...extraProperties(value, ["effectiveAt", "value"]),
      effective_at: value.effectiveAt,
      value: value.value,
    };
  },
};
