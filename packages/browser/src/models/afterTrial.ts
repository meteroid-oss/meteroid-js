// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type RecurringAmount, RecurringAmountSerializer } from "./recurringAmount.js";
/**
 * What the subscription bills once its trial ends: its recurring fees per cadence, before
 * coupons, usage and tax.
 */
export interface AfterTrial {
  /** ISO 4217. */
  currency: string;
  /** One per cadence, the subscription's own first; empty when only usage is billed. */
  recurring: RecurringAmount[];
  /** The trial's end, when billing starts. */
  startDate: string;
}

/** Converts `AfterTrial` values from (`parse`) and to (`serialize`) their JSON form. */
export const AfterTrialSerializer = {
  parse(json: any, path = "$"): AfterTrial {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["currency", "recurring", "start_date"]),
      currency: decodeString(json["currency"], path, "currency"),
      recurring: decodeList(
        json["recurring"],
        path,
        "recurring",
        (item: any, p: string, i: number) =>
          RecurringAmountSerializer.parse(item, decodePath(p, i))
      ),
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: AfterTrial): any {
    return {
      ...extraProperties(value, ["currency", "recurring", "startDate"]),
      currency: value.currency,
      recurring: value.recurring.map((item: any) =>
        RecurringAmountSerializer.serialize(item)
      ),
      start_date: value.startDate,
    };
  },
};
