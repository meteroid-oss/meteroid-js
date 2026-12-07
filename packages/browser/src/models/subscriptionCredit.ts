// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** Credit that only one subscription can use. */
export interface SubscriptionCredit {
  /** Its credit on account, in minor units of the wallet. */
  creditOnAccount: number;
  /** The subscription it pays the charges of. */
  subscription: SubscriptionRef;
}

/** Converts `SubscriptionCredit` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionCreditSerializer = {
  parse(json: any, path = "$"): SubscriptionCredit {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["credit_on_account", "subscription"]),
      creditOnAccount: decodeInteger(
        json["credit_on_account"],
        path,
        "credit_on_account"
      ),
      subscription: SubscriptionRefSerializer.parse(
        json["subscription"],
        decodePath(path, "subscription")
      ),
    };
  },

  serialize(value: SubscriptionCredit): any {
    return {
      ...extraProperties(value, ["creditOnAccount", "subscription"]),
      credit_on_account: value.creditOnAccount,
      subscription: SubscriptionRefSerializer.serialize(value.subscription),
    };
  },
};
