// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The offer applied; the subscription stays. */
export interface RetentionOfferAccepted {
  /** When the discount or the plan change applies; absent for a contact request. */
  effectiveDate?: string | undefined;
}

/** Converts `RetentionOfferAccepted` values from (`parse`) and to (`serialize`) their JSON form. */
export const RetentionOfferAcceptedSerializer = {
  parse(json: any, path = "$"): RetentionOfferAccepted {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["effective_date"]),
      effectiveDate:
        json["effective_date"] != null
          ? decodeString(json["effective_date"], path, "effective_date")
          : undefined,
    };
  },

  serialize(value: RetentionOfferAccepted): any {
    return {
      ...extraProperties(value, ["effectiveDate"]),
      effective_date: value.effectiveDate,
    };
  },
};
