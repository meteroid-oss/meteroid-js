// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodePath } from "../decode.js";
import { type CardEligibility, CardEligibilitySerializer } from "./cardEligibility.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** The customer's place on the page. */
export interface PricingPageCustomer {
  /** Where each card stands for the customer, by plan code; empty without a subscription. */
  eligibility: { [key: string]: CardEligibility };
  /** The customer's subscription to a plan of the page; absent when it has none. */
  subscription?: SubscriptionRef | undefined;
}

/** Converts `PricingPageCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const PricingPageCustomerSerializer = {
  parse(json: any, path = "$"): PricingPageCustomer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["eligibility", "subscription"]),
      eligibility: decodeMap(
        json["eligibility"],
        path,
        "eligibility",
        (entry: any, p: string, key: string) =>
          CardEligibilitySerializer.parse(entry, decodePath(p, key))
      ),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
    };
  },

  serialize(value: PricingPageCustomer): any {
    return {
      ...extraProperties(value, ["eligibility", "subscription"]),
      eligibility: Object.fromEntries(
        Object.entries(value.eligibility).map(([key, entry]) => [
          key,
          CardEligibilitySerializer.serialize(entry),
        ])
      ),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
    };
  },
};
