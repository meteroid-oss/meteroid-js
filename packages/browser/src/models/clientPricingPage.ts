// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type PricingPage, PricingPageSerializer } from "./pricingPage.js";
import {
  type PricingPageCustomer,
  PricingPageCustomerSerializer,
} from "./pricingPageCustomer.js";
/** A pricing page, with the customer's place on it when read with a customer token. */
export interface ClientPricingPage extends PricingPage {
  customer?: PricingPageCustomer | undefined;
}

/** Converts `ClientPricingPage` values from (`parse`) and to (`serialize`) their JSON form. */
export const ClientPricingPageSerializer = {
  parse(json: any, path = "$"): ClientPricingPage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "customer",
        "cards",
        "currencies",
        "currency",
        "family",
        "name",
        "option",
        "options",
      ]),
      ...pickProperties(PricingPageSerializer.parse(json, path), [
        "cards",
        "currencies",
        "currency",
        "family",
        "name",
        "option",
        "options",
      ]),
      customer:
        json["customer"] != null
          ? PricingPageCustomerSerializer.parse(
              json["customer"],
              decodePath(path, "customer")
            )
          : undefined,
    };
  },

  serialize(value: ClientPricingPage): any {
    return {
      ...extraProperties(value, [
        "customer",
        "cards",
        "currencies",
        "currency",
        "family",
        "name",
        "option",
        "options",
      ]),
      ...pickProperties(PricingPageSerializer.serialize(value), [
        "cards",
        "currencies",
        "currency",
        "family",
        "name",
        "option",
        "options",
      ]),
      customer:
        value.customer != null
          ? PricingPageCustomerSerializer.serialize(value.customer)
          : undefined,
    };
  },
};
