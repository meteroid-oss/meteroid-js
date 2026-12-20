// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type PaymentMethodSetupType,
  PaymentMethodSetupTypeSerializer,
} from "./paymentMethodSetupType.js";
/** A payment method the customer may set up, per their invoicing entity's providers. */
export interface PaymentMethodOption {
  /**
   * Whether a set-up starts; when not, `unavailable_reason` says why, as the customer may
   * read it (a provider refusing the customer's details).
   */
  available: boolean;
  type: PaymentMethodSetupType;
  unavailableReason?: string | undefined;
}

/** Converts `PaymentMethodOption` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodOptionSerializer = {
  parse(json: any, path = "$"): PaymentMethodOption {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["available", "type", "unavailable_reason"]),
      available: decodeBoolean(json["available"], path, "available"),
      type: PaymentMethodSetupTypeSerializer.parse(
        json["type"],
        decodePath(path, "type")
      ),
      unavailableReason:
        json["unavailable_reason"] != null
          ? decodeString(json["unavailable_reason"], path, "unavailable_reason")
          : undefined,
    };
  },

  serialize(value: PaymentMethodOption): any {
    return {
      ...extraProperties(value, ["available", "type", "unavailableReason"]),
      available: value.available,
      type: PaymentMethodSetupTypeSerializer.serialize(value.type),
      unavailable_reason: value.unavailableReason,
    };
  },
};
