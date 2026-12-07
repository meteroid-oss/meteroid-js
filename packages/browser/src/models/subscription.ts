// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type CurrentPeriod, CurrentPeriodSerializer } from "./currentPeriod.js";
import { type Dates, DatesSerializer } from "./dates.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import { type QuantityState, QuantityStateSerializer } from "./quantityState.js";
import { type SubscribedAddOn, SubscribedAddOnSerializer } from "./subscribedAddOn.js";
import {
  type SubscriptionActions,
  SubscriptionActionsSerializer,
} from "./subscriptionActions.js";
import {
  type SubscriptionCancellation,
  SubscriptionCancellationSerializer,
} from "./subscriptionCancellation.js";
import {
  type SubscriptionScheduledChange,
  SubscriptionScheduledChangeSerializer,
} from "./subscriptionScheduledChange.js";
import {
  type SubscriptionStatus,
  SubscriptionStatusSerializer,
} from "./subscriptionStatus.js";
import {
  type SubscriptionTrial,
  SubscriptionTrialSerializer,
} from "./subscriptionTrial.js";
/**
 * A subscription of the customer. A list reads what the subscription itself holds; a single
 * read adds its quantities, add-ons, schedule, cancellation and what the customer may change.
 */
export interface Subscription {
  /** What the customer may change themselves. Single read only. */
  actions?: SubscriptionActions | undefined;
  /** The add-ons it holds. Single read only. */
  addOns?: SubscribedAddOn[] | undefined;
  /** How often it renews. */
  cadence: Cadence;
  /** The cancellation waiting for its date. Single read only. */
  cancellation?: SubscriptionCancellation | undefined;
  /** What it is billed in (ISO 4217). */
  currency: string;
  currentPeriod: CurrentPeriod;
  dates: Dates;
  /** The subscription's id, `sub_…`. */
  id: string;
  /** The plan, with the version and option it is on. */
  plan: PlanRef;
  /** The plan's name. */
  planName: string;
  /** The managed quantities it holds (seats), by code. Single read only. */
  quantities?: { [key: string]: QuantityState } | undefined;
  /** The changes waiting for their date, soonest first. Single read only. */
  schedule?: SubscriptionScheduledChange[] | undefined;
  status: SubscriptionStatus;
  /** Its prices are quoted tax included. */
  taxInclusive: boolean;
  trial?: SubscriptionTrial | undefined;
}

/** Converts `Subscription` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionSerializer = {
  parse(json: any, path = "$"): Subscription {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "actions",
        "add_ons",
        "cadence",
        "cancellation",
        "currency",
        "current_period",
        "dates",
        "id",
        "plan",
        "plan_name",
        "quantities",
        "schedule",
        "status",
        "tax_inclusive",
        "trial",
      ]),
      actions:
        json["actions"] != null
          ? SubscriptionActionsSerializer.parse(
              json["actions"],
              decodePath(path, "actions")
            )
          : undefined,
      addOns:
        json["add_ons"] != null
          ? decodeList(
              json["add_ons"],
              path,
              "add_ons",
              (item: any, p: string, i: number) =>
                SubscribedAddOnSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      cadence: CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence")),
      cancellation:
        json["cancellation"] != null
          ? SubscriptionCancellationSerializer.parse(
              json["cancellation"],
              decodePath(path, "cancellation")
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      currentPeriod: CurrentPeriodSerializer.parse(
        json["current_period"],
        decodePath(path, "current_period")
      ),
      dates: DatesSerializer.parse(json["dates"], decodePath(path, "dates")),
      id: decodeString(json["id"], path, "id"),
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      planName: decodeString(json["plan_name"], path, "plan_name"),
      quantities:
        json["quantities"] != null
          ? decodeMap(
              json["quantities"],
              path,
              "quantities",
              (entry: any, p: string, key: string) =>
                QuantityStateSerializer.parse(entry, decodePath(p, key))
            )
          : undefined,
      schedule:
        json["schedule"] != null
          ? decodeList(
              json["schedule"],
              path,
              "schedule",
              (item: any, p: string, i: number) =>
                SubscriptionScheduledChangeSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      status: SubscriptionStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
      taxInclusive: decodeBoolean(json["tax_inclusive"], path, "tax_inclusive"),
      trial:
        json["trial"] != null
          ? SubscriptionTrialSerializer.parse(json["trial"], decodePath(path, "trial"))
          : undefined,
    };
  },

  serialize(value: Subscription): any {
    return {
      ...extraProperties(value, [
        "actions",
        "addOns",
        "cadence",
        "cancellation",
        "currency",
        "currentPeriod",
        "dates",
        "id",
        "plan",
        "planName",
        "quantities",
        "schedule",
        "status",
        "taxInclusive",
        "trial",
      ]),
      actions:
        value.actions != null
          ? SubscriptionActionsSerializer.serialize(value.actions)
          : undefined,
      add_ons:
        value.addOns != null
          ? value.addOns.map((item: any) => SubscribedAddOnSerializer.serialize(item))
          : undefined,
      cadence: CadenceSerializer.serialize(value.cadence),
      cancellation:
        value.cancellation != null
          ? SubscriptionCancellationSerializer.serialize(value.cancellation)
          : undefined,
      currency: value.currency,
      current_period: CurrentPeriodSerializer.serialize(value.currentPeriod),
      dates: DatesSerializer.serialize(value.dates),
      id: value.id,
      plan: PlanRefSerializer.serialize(value.plan),
      plan_name: value.planName,
      quantities:
        value.quantities != null
          ? Object.fromEntries(
              Object.entries(value.quantities).map(([key, entry]) => [
                key,
                QuantityStateSerializer.serialize(entry),
              ])
            )
          : undefined,
      schedule:
        value.schedule != null
          ? value.schedule.map((item: any) =>
              SubscriptionScheduledChangeSerializer.serialize(item)
            )
          : undefined,
      status: SubscriptionStatusSerializer.serialize(value.status),
      tax_inclusive: value.taxInclusive,
      trial:
        value.trial != null
          ? SubscriptionTrialSerializer.serialize(value.trial)
          : undefined,
    };
  },
};
