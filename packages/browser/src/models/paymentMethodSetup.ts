// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type PaymentMethodSetupType,
  PaymentMethodSetupTypeSerializer,
} from "./paymentMethodSetupType.js";
/** Where to send the customer's browser to add the payment method. */
export interface PaymentMethodSetup {
  type: PaymentMethodSetupType;
  /**
   * The provider's page (Mollie, GoCardless, Stancer), or the portal's form for a provider
   * whose form mounts in a page (Stripe). Single use: start a new set-up for a new attempt.
   */
  url: string;
}

/** Converts `PaymentMethodSetup` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodSetupSerializer = {
  parse(json: any, path = "$"): PaymentMethodSetup {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["type", "url"]),
      type: PaymentMethodSetupTypeSerializer.parse(
        json["type"],
        decodePath(path, "type")
      ),
      url: decodeString(json["url"], path, "url"),
    };
  },

  serialize(value: PaymentMethodSetup): any {
    return {
      ...extraProperties(value, ["type", "url"]),
      type: PaymentMethodSetupTypeSerializer.serialize(value.type),
      url: value.url,
    };
  },
};
