// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AutoTopUp, AutoTopUpSerializer } from "./autoTopUp.js";
import { type CreditUnitRef, CreditUnitRefSerializer } from "./creditUnitRef.js";
import {
  type SubscriptionCredit,
  SubscriptionCreditSerializer,
} from "./subscriptionCredit.js";
import { type UnitPrice, UnitPriceSerializer } from "./unitPrice.js";
import { type UsageAtZero, UsageAtZeroSerializer } from "./usageAtZero.js";
/**
 * A customer's credit in one currency or credit unit. The customer's own currency is always
 * listed, even empty.
 */
export interface Wallet {
  /** When `balance` and `unbilled_usage` were computed. */
  asOf?: Date | undefined;
  /** Its automatic top-up; absent when none is set. */
  autoTopUp?: AutoTopUp | undefined;
  /**
   * `credit_on_account` less the part of `unbilled_usage` credit will pay; never negative.
   * Absent until the customer's usage was priced once.
   */
  balance?: number | undefined;
  /**
   * Credit granted, in effect, not applied to an invoice nor expired; usage not invoiced yet is
   * not deducted (see `balance`).
   */
  creditOnAccount: number;
  /** The credit unit; absent for a currency. */
  creditUnit?: CreditUnitRef | undefined;
  /** Decimal places of `credit_unit`: amounts are integers of 10^-precision credit. */
  creditUnitPrecision?: number | undefined;
  /** Absent for a credit unit wallet. */
  currency?: string | undefined;
  /** Usage is refused once the credit is used up, for one active subscription at least. */
  deniesAtZero: boolean;
  /** Balances sending `wallet.balance_low` once crossed downward; ascending, at most 5. */
  lowBalanceThresholds: number[];
  /** The part of `credit_on_account` only one subscription can use, per subscription. */
  subscriptionCredit: SubscriptionCredit[];
  /** Usage priced but not invoiced yet, tax included. */
  unbilledUsage?: number | undefined;
  /** A credit unit wallet: the customer's agreed price per credit; the list price when absent. */
  unitPrice?: UnitPrice | undefined;
  /** Credit granted that takes effect later. */
  upcomingCredit: number;
  /** What the customer's usage does once the credit runs out, as set for this customer. */
  usageAtZero: UsageAtZero;
  /** The part of `credit_on_account` that pays only usage charges. */
  usageOnlyCredit: number;
}

/** Converts `Wallet` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletSerializer = {
  parse(json: any, path = "$"): Wallet {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "as_of",
        "auto_top_up",
        "balance",
        "credit_on_account",
        "credit_unit",
        "credit_unit_precision",
        "currency",
        "denies_at_zero",
        "low_balance_thresholds",
        "subscription_credit",
        "unbilled_usage",
        "unit_price",
        "upcoming_credit",
        "usage_at_zero",
        "usage_only_credit",
      ]),
      asOf:
        json["as_of"] != null ? decodeDateTime(json["as_of"], path, "as_of") : undefined,
      autoTopUp:
        json["auto_top_up"] != null
          ? AutoTopUpSerializer.parse(
              json["auto_top_up"],
              decodePath(path, "auto_top_up")
            )
          : undefined,
      balance:
        json["balance"] != null
          ? decodeInteger(json["balance"], path, "balance")
          : undefined,
      creditOnAccount: decodeInteger(
        json["credit_on_account"],
        path,
        "credit_on_account"
      ),
      creditUnit:
        json["credit_unit"] != null
          ? CreditUnitRefSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      creditUnitPrecision:
        json["credit_unit_precision"] != null
          ? decodeInteger(json["credit_unit_precision"], path, "credit_unit_precision")
          : undefined,
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      deniesAtZero: decodeBoolean(json["denies_at_zero"], path, "denies_at_zero"),
      lowBalanceThresholds: decodeList(
        json["low_balance_thresholds"],
        path,
        "low_balance_thresholds",
        (item: any, p: string, i: number) => decodeInteger(item, p, i)
      ),
      subscriptionCredit: decodeList(
        json["subscription_credit"],
        path,
        "subscription_credit",
        (item: any, p: string, i: number) =>
          SubscriptionCreditSerializer.parse(item, decodePath(p, i))
      ),
      unbilledUsage:
        json["unbilled_usage"] != null
          ? decodeInteger(json["unbilled_usage"], path, "unbilled_usage")
          : undefined,
      unitPrice:
        json["unit_price"] != null
          ? UnitPriceSerializer.parse(json["unit_price"], decodePath(path, "unit_price"))
          : undefined,
      upcomingCredit: decodeInteger(json["upcoming_credit"], path, "upcoming_credit"),
      usageAtZero: UsageAtZeroSerializer.parse(
        json["usage_at_zero"],
        decodePath(path, "usage_at_zero")
      ),
      usageOnlyCredit: decodeInteger(
        json["usage_only_credit"],
        path,
        "usage_only_credit"
      ),
    };
  },

  serialize(value: Wallet): any {
    return {
      ...extraProperties(value, [
        "asOf",
        "autoTopUp",
        "balance",
        "creditOnAccount",
        "creditUnit",
        "creditUnitPrecision",
        "currency",
        "deniesAtZero",
        "lowBalanceThresholds",
        "subscriptionCredit",
        "unbilledUsage",
        "unitPrice",
        "upcomingCredit",
        "usageAtZero",
        "usageOnlyCredit",
      ]),
      as_of: value.asOf,
      auto_top_up:
        value.autoTopUp != null
          ? AutoTopUpSerializer.serialize(value.autoTopUp)
          : undefined,
      balance: value.balance,
      credit_on_account: value.creditOnAccount,
      credit_unit:
        value.creditUnit != null
          ? CreditUnitRefSerializer.serialize(value.creditUnit)
          : undefined,
      credit_unit_precision: value.creditUnitPrecision,
      currency: value.currency,
      denies_at_zero: value.deniesAtZero,
      low_balance_thresholds: value.lowBalanceThresholds,
      subscription_credit: value.subscriptionCredit.map((item: any) =>
        SubscriptionCreditSerializer.serialize(item)
      ),
      unbilled_usage: value.unbilledUsage,
      unit_price:
        value.unitPrice != null
          ? UnitPriceSerializer.serialize(value.unitPrice)
          : undefined,
      upcoming_credit: value.upcomingCredit,
      usage_at_zero: UsageAtZeroSerializer.serialize(value.usageAtZero),
      usage_only_credit: value.usageOnlyCredit,
    };
  },
};
