// this file is @generated
import { decodeString } from "../decode.js";
/** Whether a charge bills each period (`recurring`) or once, on the first invoice (`one_time`). */
export const Recurrence = {
  Recurring: "recurring",
  OneTime: "one_time",
} as const;
export type Recurrence = (typeof Recurrence)[keyof typeof Recurrence] | (string & {});

/** Converts `Recurrence` values from (`parse`) and to (`serialize`) their JSON form. */
export const RecurrenceSerializer = {
  parse(json: any, path = "$"): Recurrence {
    return decodeString(json, path);
  },

  serialize(value: Recurrence): any {
    return value;
  },
};
