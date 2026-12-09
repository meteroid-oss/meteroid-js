// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type Billing, BillingSerializer } from "./billing.js";
import { type Recurrence, RecurrenceSerializer } from "./recurrence.js";
/**
 * When a charge bills. Left out of a request, a metered charge bills recurring in arrears
 * (in advance when priced in levels), any other recurring in advance.
 */
export interface Timing {
  /**
   * At the start of the period, or at its end. A one-time charge, seats and usage levels
   * bill in advance; other usage in arrears.
   */
  billing: Billing;
  /** Each period, or once. */
  recurrence: Recurrence;
}

/** Converts `Timing` values from (`parse`) and to (`serialize`) their JSON form. */
export const TimingSerializer = {
  parse(json: any, path = "$"): Timing {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["billing", "recurrence"]),
      billing: BillingSerializer.parse(json["billing"], decodePath(path, "billing")),
      recurrence: RecurrenceSerializer.parse(
        json["recurrence"],
        decodePath(path, "recurrence")
      ),
    };
  },

  serialize(value: Timing): any {
    return {
      ...extraProperties(value, ["billing", "recurrence"]),
      billing: BillingSerializer.serialize(value.billing),
      recurrence: RecurrenceSerializer.serialize(value.recurrence),
    };
  },
};
