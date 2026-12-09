// this file is @generated
import { decodeObject } from "../decode.js";
import { type RequestAddOn, RequestAddOnSerializer } from "./requestAddOn.js";
import { type RequestFeature, RequestFeatureSerializer } from "./requestFeature.js";
import { type RequestPlan, RequestPlanSerializer } from "./requestPlan.js";
import { type RequestProduct, RequestProductSerializer } from "./requestProduct.js";

export interface CreateFeatureRequestItemFeature extends RequestFeature {
  type: "feature";
}
export interface CreateFeatureRequestItemPlan extends RequestPlan {
  type: "plan";
}
export interface CreateFeatureRequestItemAddOn extends RequestAddOn {
  type: "add_on";
}
export interface CreateFeatureRequestItemProduct extends RequestProduct {
  type: "product";
}

/** What to ask for: a feature, a plan, an add-on or a product. */
export type CreateFeatureRequestItem =
  | CreateFeatureRequestItemFeature
  | CreateFeatureRequestItemPlan
  | CreateFeatureRequestItemAddOn
  | CreateFeatureRequestItemProduct;

/** Converts `CreateFeatureRequestItem` values from (`parse`) and to (`serialize`) their JSON form. */
export const CreateFeatureRequestItemSerializer = {
  parse(json: any, path = "$"): CreateFeatureRequestItem {
    decodeObject(json, path);
    switch (json["type"]) {
      case "feature":
        return {
          ...RequestFeatureSerializer.parse(json, path),
          type: "feature",
        };
      case "plan":
        return {
          ...RequestPlanSerializer.parse(json, path),
          type: "plan",
        };
      case "add_on":
        return {
          ...RequestAddOnSerializer.parse(json, path),
          type: "add_on",
        };
      case "product":
        return {
          ...RequestProductSerializer.parse(json, path),
          type: "product",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: CreateFeatureRequestItem): any {
    switch (value.type) {
      case "feature":
        return {
          ...RequestFeatureSerializer.serialize(value),
          type: "feature",
        };
      case "plan":
        return {
          ...RequestPlanSerializer.serialize(value),
          type: "plan",
        };
      case "add_on":
        return {
          ...RequestAddOnSerializer.serialize(value),
          type: "add_on",
        };
      case "product":
        return {
          ...RequestProductSerializer.serialize(value),
          type: "product",
        };
      default:
        return value;
    }
  },
};
