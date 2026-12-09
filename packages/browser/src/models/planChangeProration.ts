// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath } from "../decode.js";
import { type PlanChangeDueNow, PlanChangeDueNowSerializer } from "./planChangeDueNow.js";
/** The change's proration over the rest of the period. Minor units. */
export interface PlanChangeProration {
  /** Usage-billed charges the change adds, prorated, billed on the next renewal. */
  arrearsCharge: number;
  /** Charged for the new plan's remaining time. */
  chargesTotal: number;
  /** Credited back for the old plan's unused time (zero or negative). */
  creditsTotal: number;
  daysInPeriod: number;
  daysRemaining: number;
  /** Absent when not priced. */
  dueNow?: PlanChangeDueNow | undefined;
  /** `charges_total` plus `credits_total`. */
  netAmount: number;
}

/** Converts `PlanChangeProration` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangeProrationSerializer = {
  parse(json: any, path = "$"): PlanChangeProration {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "arrears_charge",
        "charges_total",
        "credits_total",
        "days_in_period",
        "days_remaining",
        "due_now",
        "net_amount",
      ]),
      arrearsCharge: decodeInteger(json["arrears_charge"], path, "arrears_charge"),
      chargesTotal: decodeInteger(json["charges_total"], path, "charges_total"),
      creditsTotal: decodeInteger(json["credits_total"], path, "credits_total"),
      daysInPeriod: decodeInteger(json["days_in_period"], path, "days_in_period"),
      daysRemaining: decodeInteger(json["days_remaining"], path, "days_remaining"),
      dueNow:
        json["due_now"] != null
          ? PlanChangeDueNowSerializer.parse(json["due_now"], decodePath(path, "due_now"))
          : undefined,
      netAmount: decodeInteger(json["net_amount"], path, "net_amount"),
    };
  },

  serialize(value: PlanChangeProration): any {
    return {
      ...extraProperties(value, [
        "arrearsCharge",
        "chargesTotal",
        "creditsTotal",
        "daysInPeriod",
        "daysRemaining",
        "dueNow",
        "netAmount",
      ]),
      arrears_charge: value.arrearsCharge,
      charges_total: value.chargesTotal,
      credits_total: value.creditsTotal,
      days_in_period: value.daysInPeriod,
      days_remaining: value.daysRemaining,
      due_now:
        value.dueNow != null
          ? PlanChangeDueNowSerializer.serialize(value.dueNow)
          : undefined,
      net_amount: value.netAmount,
    };
  },
};
