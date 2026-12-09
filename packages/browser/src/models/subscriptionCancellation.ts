// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodeString } from "../decode.js";
/**
 * A cancellation waiting for its date. The merchant's reason shows only when the customer gave
 * it.
 */
export interface SubscriptionCancellation {
  effectiveDate: string;
  initiatedByCustomer: boolean;
  /** The reason the customer gave. */
  reason?: string | undefined;
}

/** Converts `SubscriptionCancellation` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionCancellationSerializer = {
  parse(json: any, path = "$"): SubscriptionCancellation {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effective_date", "initiated_by_customer", "reason"]),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      initiatedByCustomer: decodeBoolean(
        json["initiated_by_customer"],
        path,
        "initiated_by_customer"
      ),
      reason:
        json["reason"] != null ? decodeString(json["reason"], path, "reason") : undefined,
    };
  },

  serialize(value: SubscriptionCancellation): any {
    return {
      ...extraProperties(value, ["effectiveDate", "initiatedByCustomer", "reason"]),
      effective_date: value.effectiveDate,
      initiated_by_customer: value.initiatedByCustomer,
      reason: value.reason,
    };
  },
};
