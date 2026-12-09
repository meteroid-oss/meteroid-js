// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
import {
  type ScheduledChangeType,
  ScheduledChangeTypeSerializer,
} from "./scheduledChangeType.js";
/** A change waiting for its date: a plan change, a cancellation, an amendment or a phase. */
export interface SubscriptionScheduledChange {
  effectiveDate: string;
  id: string;
  initiatedByCustomer: boolean;
  /** The plan a plan change moves to. */
  plan?: PlanRef | undefined;
  type: ScheduledChangeType;
}

/** Converts `SubscriptionScheduledChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionScheduledChangeSerializer = {
  parse(json: any, path = "$"): SubscriptionScheduledChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "effective_date",
        "id",
        "initiated_by_customer",
        "plan",
        "type",
      ]),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      id: decodeString(json["id"], path, "id"),
      initiatedByCustomer: decodeBoolean(
        json["initiated_by_customer"],
        path,
        "initiated_by_customer"
      ),
      plan:
        json["plan"] != null
          ? PlanRefSerializer.parse(json["plan"], decodePath(path, "plan"))
          : undefined,
      type: ScheduledChangeTypeSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: SubscriptionScheduledChange): any {
    return {
      ...extraProperties(value, [
        "effectiveDate",
        "id",
        "initiatedByCustomer",
        "plan",
        "type",
      ]),
      effective_date: value.effectiveDate,
      id: value.id,
      initiated_by_customer: value.initiatedByCustomer,
      plan: value.plan != null ? PlanRefSerializer.serialize(value.plan) : undefined,
      type: ScheduledChangeTypeSerializer.serialize(value.type),
    };
  },
};
