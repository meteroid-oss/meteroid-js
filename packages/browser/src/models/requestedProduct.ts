// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
/** A product asked for, or a trial of it. */
export interface RequestedProduct {
  id: string;
  product: ProductRef;
  trialDays?: number | undefined;
  /** `product`: names this variant of `FeatureRequestItem`. */
  type: "product";
}

/** Converts `RequestedProduct` values from (`parse`) and to (`serialize`) their JSON form. */
export const RequestedProductSerializer = {
  parse(json: any, path = "$"): RequestedProduct {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["id", "product", "trial_days", "type"]),
      id: decodeString(json["id"], path, "id"),
      product: ProductRefSerializer.parse(json["product"], decodePath(path, "product")),
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : undefined,
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "product")
          : "product",
    };
  },

  serialize(value: RequestedProduct): any {
    return {
      ...extraProperties(value, ["id", "product", "trialDays", "type"]),
      id: value.id,
      product: ProductRefSerializer.serialize(value.product),
      trial_days: value.trialDays,
      type: value.type ?? "product",
    };
  },
};
