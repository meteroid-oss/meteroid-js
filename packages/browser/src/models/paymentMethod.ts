// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type CustomerPaymentMethodId,
  CustomerPaymentMethodIdSerializer,
} from "./customerPaymentMethodId.js";
import { type PaymentCard, PaymentCardSerializer } from "./paymentCard.js";
import {
  type PaymentMethodType,
  PaymentMethodTypeSerializer,
} from "./paymentMethodType.js";
/** An instrument the customer saved with a payment provider. */
export interface PaymentMethod {
  /** The end of a bank account's number, for a debit or a transfer. */
  accountNumberHint?: string | undefined;
  /** A card's details; absent on another type. */
  card?: PaymentCard | undefined;
  createdAt: Date;
  /**
   * The customer's default: what an invoice, a top-up or an automatic top-up is charged with
   * when it names none. One payment method of a customer at most.
   */
  default: boolean;
  /** Its id: what a top-up's `payment_method` names. */
  id: CustomerPaymentMethodId;
  /** As the customer knows it: `Visa •••• 4242`, `SEPA Direct Debit •••• 1234`. */
  label: string;
  type: PaymentMethodType;
  updatedAt: Date;
}

/** Converts `PaymentMethod` values from (`parse`) and to (`serialize`) their JSON form. */
export const PaymentMethodSerializer = {
  parse(json: any, path = "$"): PaymentMethod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "account_number_hint",
        "card",
        "created_at",
        "default",
        "id",
        "label",
        "type",
        "updated_at",
      ]),
      accountNumberHint:
        json["account_number_hint"] != null
          ? decodeString(json["account_number_hint"], path, "account_number_hint")
          : undefined,
      card:
        json["card"] != null
          ? PaymentCardSerializer.parse(json["card"], decodePath(path, "card"))
          : undefined,
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      default: decodeBoolean(json["default"], path, "default"),
      id: CustomerPaymentMethodIdSerializer.parse(json["id"], decodePath(path, "id")),
      label: decodeString(json["label"], path, "label"),
      type: PaymentMethodTypeSerializer.parse(json["type"], decodePath(path, "type")),
      updatedAt: decodeDateTime(json["updated_at"], path, "updated_at"),
    };
  },

  serialize(value: PaymentMethod): any {
    return {
      ...extraProperties(value, [
        "accountNumberHint",
        "card",
        "createdAt",
        "default",
        "id",
        "label",
        "type",
        "updatedAt",
      ]),
      account_number_hint: value.accountNumberHint,
      card: value.card != null ? PaymentCardSerializer.serialize(value.card) : undefined,
      created_at: value.createdAt,
      default: value.default,
      id: CustomerPaymentMethodIdSerializer.serialize(value.id),
      label: value.label,
      type: PaymentMethodTypeSerializer.serialize(value.type),
      updated_at: value.updatedAt,
    };
  },
};
