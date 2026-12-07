// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import {
  type FirstChargeEstimate,
  FirstChargeEstimateSerializer,
} from "./firstChargeEstimate.js";
import { type OfferRef, OfferRefSerializer } from "./offerRef.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type TrialAtEnd, TrialAtEndSerializer } from "./trialAtEnd.js";
import {
  type TrialMissingPaymentMethod,
  TrialMissingPaymentMethodSerializer,
} from "./trialMissingPaymentMethod.js";
import { type TrialStatus, TrialStatusSerializer } from "./trialStatus.js";
/**
 * The subscription's trial, the free period before it is billed, as recorded at its start;
 * absent when it has none. Lists carry its `status`, `days` and dates; the rest is read on a
 * single subscription.
 */
export interface SubscriptionTrial {
  /** What its end does. */
  atEnd?: TrialAtEnd | undefined;
  /** The day billing starts when the subscription converts: its end. */
  billingStartDate: string;
  /** Its length in days, from its start. */
  days: number;
  /** Exclusive: the day after its last. */
  endDate: string;
  /** When it ended; absent while it runs. */
  endedAt?: Date | undefined;
  /** The plan whose entitlements it gives over the subscription's own; none: its own. */
  entitlementsFrom?: PlanRef | undefined;
  /** What its end is estimated to charge first, while it runs and converts. */
  firstChargeEstimate?: FirstChargeEstimate | undefined;
  /** Whether the subscription has a payment method it is charged or invoiced with. */
  hasPaymentMethod?: boolean | undefined;
  /**
   * What a converting end does if the subscription is charged automatically and has no
   * payment method then.
   */
  missingPaymentMethod?: TrialMissingPaymentMethod | undefined;
  /** The offer it came from. */
  offer?: OfferRef | undefined;
  /** Its first day. */
  startDate: string;
  /** Where it stands. */
  status: TrialStatus;
}

/** Converts `SubscriptionTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionTrialSerializer = {
  parse(json: any, path = "$"): SubscriptionTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at_end",
        "billing_start_date",
        "days",
        "end_date",
        "ended_at",
        "entitlements_from",
        "first_charge_estimate",
        "has_payment_method",
        "missing_payment_method",
        "offer",
        "start_date",
        "status",
      ]),
      atEnd:
        json["at_end"] != null
          ? TrialAtEndSerializer.parse(json["at_end"], decodePath(path, "at_end"))
          : undefined,
      billingStartDate: decodeString(
        json["billing_start_date"],
        path,
        "billing_start_date"
      ),
      days: decodeInteger(json["days"], path, "days"),
      endDate: decodeString(json["end_date"], path, "end_date"),
      endedAt:
        json["ended_at"] != null
          ? decodeDateTime(json["ended_at"], path, "ended_at")
          : undefined,
      entitlementsFrom:
        json["entitlements_from"] != null
          ? PlanRefSerializer.parse(
              json["entitlements_from"],
              decodePath(path, "entitlements_from")
            )
          : undefined,
      firstChargeEstimate:
        json["first_charge_estimate"] != null
          ? FirstChargeEstimateSerializer.parse(
              json["first_charge_estimate"],
              decodePath(path, "first_charge_estimate")
            )
          : undefined,
      hasPaymentMethod:
        json["has_payment_method"] != null
          ? decodeBoolean(json["has_payment_method"], path, "has_payment_method")
          : undefined,
      missingPaymentMethod:
        json["missing_payment_method"] != null
          ? TrialMissingPaymentMethodSerializer.parse(
              json["missing_payment_method"],
              decodePath(path, "missing_payment_method")
            )
          : undefined,
      offer:
        json["offer"] != null
          ? OfferRefSerializer.parse(json["offer"], decodePath(path, "offer"))
          : undefined,
      startDate: decodeString(json["start_date"], path, "start_date"),
      status: TrialStatusSerializer.parse(json["status"], decodePath(path, "status")),
    };
  },

  serialize(value: SubscriptionTrial): any {
    return {
      ...extraProperties(value, [
        "atEnd",
        "billingStartDate",
        "days",
        "endDate",
        "endedAt",
        "entitlementsFrom",
        "firstChargeEstimate",
        "hasPaymentMethod",
        "missingPaymentMethod",
        "offer",
        "startDate",
        "status",
      ]),
      at_end:
        value.atEnd != null ? TrialAtEndSerializer.serialize(value.atEnd) : undefined,
      billing_start_date: value.billingStartDate,
      days: value.days,
      end_date: value.endDate,
      ended_at: value.endedAt,
      entitlements_from:
        value.entitlementsFrom != null
          ? PlanRefSerializer.serialize(value.entitlementsFrom)
          : undefined,
      first_charge_estimate:
        value.firstChargeEstimate != null
          ? FirstChargeEstimateSerializer.serialize(value.firstChargeEstimate)
          : undefined,
      has_payment_method: value.hasPaymentMethod,
      missing_payment_method:
        value.missingPaymentMethod != null
          ? TrialMissingPaymentMethodSerializer.serialize(value.missingPaymentMethod)
          : undefined,
      offer: value.offer != null ? OfferRefSerializer.serialize(value.offer) : undefined,
      start_date: value.startDate,
      status: TrialStatusSerializer.serialize(value.status),
    };
  },
};
