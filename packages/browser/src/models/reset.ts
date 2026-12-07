// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type BillingCycleReset,
  BillingCycleResetSerializer,
} from "./billingCycleReset.js";
import { type CalendarReset, CalendarResetSerializer } from "./calendarReset.js";
import { type FixedWindowReset, FixedWindowResetSerializer } from "./fixedWindowReset.js";
import { type NeverReset, NeverResetSerializer } from "./neverReset.js";
import {
  type SlidingWindowReset,
  SlidingWindowResetSerializer,
} from "./slidingWindowReset.js";

export interface ResetBillingCycle extends BillingCycleReset {
  type: "billing_cycle";
}
export interface ResetNever extends NeverReset {
  type: "never";
}
export interface ResetCalendar extends CalendarReset {
  type: "calendar";
}
export interface ResetFixedWindow extends FixedWindowReset {
  type: "fixed_window";
}
export interface ResetSlidingWindow extends SlidingWindowReset {
  type: "sliding_window";
}

/** When the usage counted against a limit starts again from zero. */
export type Reset =
  | ResetBillingCycle
  | ResetNever
  | ResetCalendar
  | ResetFixedWindow
  | ResetSlidingWindow;

/** Converts `Reset` values from (`parse`) and to (`serialize`) their JSON form. */
export const ResetSerializer = {
  parse(json: any, path = "$"): Reset {
    decodeObject(json, path);
    switch (json["type"]) {
      case "billing_cycle":
        return {
          ...BillingCycleResetSerializer.parse(json, path),
          type: "billing_cycle",
        };
      case "never":
        return {
          ...NeverResetSerializer.parse(json, path),
          type: "never",
        };
      case "calendar":
        return {
          ...CalendarResetSerializer.parse(json, path),
          type: "calendar",
        };
      case "fixed_window":
        return {
          ...FixedWindowResetSerializer.parse(json, path),
          type: "fixed_window",
        };
      case "sliding_window":
        return {
          ...SlidingWindowResetSerializer.parse(json, path),
          type: "sliding_window",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: Reset): any {
    switch (value.type) {
      case "billing_cycle":
        return {
          ...BillingCycleResetSerializer.serialize(value),
          type: "billing_cycle",
        };
      case "never":
        return {
          ...NeverResetSerializer.serialize(value),
          type: "never",
        };
      case "calendar":
        return {
          ...CalendarResetSerializer.serialize(value),
          type: "calendar",
        };
      case "fixed_window":
        return {
          ...FixedWindowResetSerializer.serialize(value),
          type: "fixed_window",
        };
      case "sliding_window":
        return {
          ...SlidingWindowResetSerializer.serialize(value),
          type: "sliding_window",
        };
      default:
        return value;
    }
  },
};
