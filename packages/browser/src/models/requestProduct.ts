// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";

export interface RequestProduct {
  /** The product, by code or id. */
  product: string;
  /** Asks for a trial of so many days (1 to 365). */
  trialDays?: number | null | undefined;
  /** `product`: names this variant of `CreateFeatureRequestItem`. */
  type: "product";
}

/** Converts `RequestProduct` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestProductSerializer = {
  parse(json: any, path = "$"): RequestProduct {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["product", "trial_days", "type"]),
      product: decodeString(json["product"], path, "product"),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : json["trial_days"],
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "product")
          : "product",
    };
  },

  serialize(value: RequestProduct): any {
    return {
      ...extraProperties(value, ["product", "trialDays", "type"]),
      product: value.product,
      trial_days: value.trialDays,
      type: value.type ?? "product",
    };
  },
};
