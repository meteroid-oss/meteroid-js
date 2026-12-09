// this file is @generated
import { decodeObject } from "../decode.js";
import { type RequestedAddOn, RequestedAddOnSerializer } from "./requestedAddOn.js";
import { type RequestedFeature, RequestedFeatureSerializer } from "./requestedFeature.js";
import { type RequestedPlan, RequestedPlanSerializer } from "./requestedPlan.js";
import { type RequestedProduct, RequestedProductSerializer } from "./requestedProduct.js";

export interface FeatureRequestItemFeature extends RequestedFeature {
  type: "feature";
}
export interface FeatureRequestItemPlan extends RequestedPlan {
  type: "plan";
}
export interface FeatureRequestItemAddOn extends RequestedAddOn {
  type: "add_on";
}
export interface FeatureRequestItemProduct extends RequestedProduct {
  type: "product";
}

/** What a request asks for: a feature, a plan, an add-on or a product. */
export type FeatureRequestItem =
  | FeatureRequestItemFeature
  | FeatureRequestItemPlan
  | FeatureRequestItemAddOn
  | FeatureRequestItemProduct;

/** Converts `FeatureRequestItem` values from (`parse`) and to (`serialize`) their JSON form. */
export const FeatureRequestItemSerializer = {
  parse(json: any, path = "$"): FeatureRequestItem {
    decodeObject(json, path);
    switch (json["type"]) {
      case "feature":
        return {
          ...RequestedFeatureSerializer.parse(json, path),
          type: "feature",
        };
      case "plan":
        return {
          ...RequestedPlanSerializer.parse(json, path),
          type: "plan",
        };
      case "add_on":
        return {
          ...RequestedAddOnSerializer.parse(json, path),
          type: "add_on",
        };
      case "product":
        return {
          ...RequestedProductSerializer.parse(json, path),
          type: "product",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: FeatureRequestItem): any {
    switch (value.type) {
      case "feature":
        return {
          ...RequestedFeatureSerializer.serialize(value),
          type: "feature",
        };
      case "plan":
        return {
          ...RequestedPlanSerializer.serialize(value),
          type: "plan",
        };
      case "add_on":
        return {
          ...RequestedAddOnSerializer.serialize(value),
          type: "add_on",
        };
      case "product":
        return {
          ...RequestedProductSerializer.serialize(value),
          type: "product",
        };
      default:
        return value;
    }
  },
};
