// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type PaymentMethodSetupType,
  PaymentMethodSetupTypeSerializer,
} from "./paymentMethodSetupType.js";

export interface PaymentMethodSetupInput {
  /**
   * Your page the customer comes back to, with
   * `meteroid_status=succeeded|processing|failed|canceled`. A hint for your UI: confirm with
   * the payment methods' list or a webhook.
   */
  returnUrl: string;
  type: PaymentMethodSetupType;
}

/** Converts `PaymentMethodSetupInput` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodSetupInputSerializer = {
  parse(json: any, path = "$"): PaymentMethodSetupInput {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["return_url", "type"]),
      returnUrl: decodeString(json["return_url"], path, "return_url"),
      type: PaymentMethodSetupTypeSerializer.parse(
        json["type"],
        decodePath(path, "type")
      ),
    };
  },

  serialize(value: PaymentMethodSetupInput): any {
    return {
      ...extraProperties(value, ["returnUrl", "type"]),
      return_url: value.returnUrl,
      type: PaymentMethodSetupTypeSerializer.serialize(value.type),
    };
  },
};
