// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject } from "../decode.js";
/** What paying for the change settles now. Minor units. */
export interface PlanChangeDueNow {
  amountDue: number;
  /** Credit from the customer's balance applied to it. */
  appliedCredits: number;
  discount: number;
  subtotal: number;
  tax: number;
  total: number;
}

/** Converts `PlanChangeDueNow` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangeDueNowSerializer = {
  parse(json: any, path = "$"): PlanChangeDueNow {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_due",
        "applied_credits",
        "discount",
        "subtotal",
        "tax",
        "total",
      ]),
      amountDue: decodeInteger(json["amount_due"], path, "amount_due"),
      appliedCredits: decodeInteger(json["applied_credits"], path, "applied_credits"),
      discount: decodeInteger(json["discount"], path, "discount"),
      subtotal: decodeInteger(json["subtotal"], path, "subtotal"),
      tax: decodeInteger(json["tax"], path, "tax"),
      total: decodeInteger(json["total"], path, "total"),
    };
  },

  serialize(value: PlanChangeDueNow): any {
    return {
      ...extraProperties(value, [
        "amountDue",
        "appliedCredits",
        "discount",
        "subtotal",
        "tax",
        "total",
      ]),
      amount_due: value.amountDue,
      applied_credits: value.appliedCredits,
      discount: value.discount,
      subtotal: value.subtotal,
      tax: value.tax,
      total: value.total,
    };
  },
};
