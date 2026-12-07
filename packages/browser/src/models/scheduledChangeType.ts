// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a scheduled change does: `plan_change` moves the subscription to another plan, option
 * or version; `cancellation` ends it; `amendment` adds or removes charges and add-ons.
 */
export const ScheduledChangeType = {
  PlanChange: "plan_change",
  Cancellation: "cancellation",
  Amendment: "amendment",
  Phase: "phase",
} as const;
export type ScheduledChangeType =
  | (typeof ScheduledChangeType)[keyof typeof ScheduledChangeType]
  | (string & {});

/** Converts `ScheduledChangeType` values from (`parse`) and to (`serialize`) their JSON form. */
export const ScheduledChangeTypeSerializer = {
  parse(json: any, path = "$"): ScheduledChangeType {
    return decodeString(json, path);
  },

  serialize(value: ScheduledChangeType): any {
    return value;
  },
};
