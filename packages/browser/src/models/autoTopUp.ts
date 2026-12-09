// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AutoTopUpMethod, AutoTopUpMethodSerializer } from "./autoTopUpMethod.js";
import { type AutoTopUpStatus, AutoTopUpStatusSerializer } from "./autoTopUpStatus.js";
import {
  type CustomerPaymentMethodId,
  CustomerPaymentMethodIdSerializer,
} from "./customerPaymentMethodId.js";
/**
 * Automatic top-up of the credit that pays any charge: it charges the customer's payment method
 * when the balance falls to `threshold`. Threshold, amount and target are credit in minor units
 * of the wallet; for a credit unit wallet, the minimum, maximum and caps are money in minor
 * units of the customer's currency.
 */
export interface AutoTopUp {
  /** With `fixed`: the credit each top-up buys. */
  amount?: number | undefined;
  /**
   * When an operator attested the customer agreed to these terms; absent when the customer
   * confirmed them in the portal.
   */
  customerConsentAttestedAt?: Date | undefined;
  /** Most charged in a rolling day, tax included. */
  dailyCap?: number | undefined;
  /** Why the last charge failed. */
  lastError?: string | undefined;
  /** When the last top-up was paid. */
  lastSucceededAt?: Date | undefined;
  /** Largest single charge. */
  maximum?: number | undefined;
  /** How much each top-up buys. */
  method: AutoTopUpMethod;
  /** Smallest single charge. */
  minimum?: number | undefined;
  /** Most charged in a calendar month (UTC), tax included. */
  monthlyCap?: number | undefined;
  /** The payment method charged; the customer's default when absent. */
  paymentMethod?: CustomerPaymentMethodId | undefined;
  /** Whether it charges. */
  status: AutoTopUpStatus;
  /** When it was suspended; absent unless `status` is `suspended`. */
  suspendedAt?: Date | undefined;
  /** With `to_target`: the balance each top-up buys back up to. */
  target?: number | undefined;
  /** The balance a top-up is bought at, once it falls to it. */
  threshold: number;
}

/** Converts `AutoTopUp` values from (`parse`) and to (`serialize`) their JSON form. */
export const AutoTopUpSerializer = {
  parse(json: any, path = "$"): AutoTopUp {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "customer_consent_attested_at",
        "daily_cap",
        "last_error",
        "last_succeeded_at",
        "maximum",
        "method",
        "minimum",
        "monthly_cap",
        "payment_method",
        "status",
        "suspended_at",
        "target",
        "threshold",
      ]),
      amount:
        json["amount"] != null
          ? decodeInteger(json["amount"], path, "amount")
          : undefined,
      customerConsentAttestedAt:
        json["customer_consent_attested_at"] != null
          ? decodeDateTime(
              json["customer_consent_attested_at"],
              path,
              "customer_consent_attested_at"
            )
          : undefined,
      dailyCap:
        json["daily_cap"] != null
          ? decodeInteger(json["daily_cap"], path, "daily_cap")
          : undefined,
      lastError:
        json["last_error"] != null
          ? decodeString(json["last_error"], path, "last_error")
          : undefined,
      lastSucceededAt:
        json["last_succeeded_at"] != null
          ? decodeDateTime(json["last_succeeded_at"], path, "last_succeeded_at")
          : undefined,
      maximum:
        json["maximum"] != null
          ? decodeInteger(json["maximum"], path, "maximum")
          : undefined,
      method: AutoTopUpMethodSerializer.parse(json["method"], decodePath(path, "method")),
      minimum:
        json["minimum"] != null
          ? decodeInteger(json["minimum"], path, "minimum")
          : undefined,
      monthlyCap:
        json["monthly_cap"] != null
          ? decodeInteger(json["monthly_cap"], path, "monthly_cap")
          : undefined,
      paymentMethod:
        json["payment_method"] != null
          ? CustomerPaymentMethodIdSerializer.parse(
              json["payment_method"],
              decodePath(path, "payment_method")
            )
          : undefined,
      status: AutoTopUpStatusSerializer.parse(json["status"], decodePath(path, "status")),
      suspendedAt:
        json["suspended_at"] != null
          ? decodeDateTime(json["suspended_at"], path, "suspended_at")
          : undefined,
      target:
        json["target"] != null
          ? decodeInteger(json["target"], path, "target")
          : undefined,
      threshold: decodeInteger(json["threshold"], path, "threshold"),
    };
  },

  serialize(value: AutoTopUp): any {
    return {
      ...extraProperties(value, [
        "amount",
        "customerConsentAttestedAt",
        "dailyCap",
        "lastError",
        "lastSucceededAt",
        "maximum",
        "method",
        "minimum",
        "monthlyCap",
        "paymentMethod",
        "status",
        "suspendedAt",
        "target",
        "threshold",
      ]),
      amount: value.amount,
      customer_consent_attested_at: value.customerConsentAttestedAt,
      daily_cap: value.dailyCap,
      last_error: value.lastError,
      last_succeeded_at: value.lastSucceededAt,
      maximum: value.maximum,
      method: AutoTopUpMethodSerializer.serialize(value.method),
      minimum: value.minimum,
      monthly_cap: value.monthlyCap,
      payment_method:
        value.paymentMethod != null
          ? CustomerPaymentMethodIdSerializer.serialize(value.paymentMethod)
          : undefined,
      status: AutoTopUpStatusSerializer.serialize(value.status),
      suspended_at: value.suspendedAt,
      target: value.target,
      threshold: value.threshold,
    };
  },
};
