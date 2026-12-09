// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject, decodeString } from "../decode.js";
/** The subscription's dates. Days are ISO 8601 dates, moments RFC 3339. */
export interface Dates {
  /**
   * When it was first activated (its start, its checkout or a manual activation); absent
   * before.
   */
  activatedAt?: Date | undefined;
  /** When it is billed from: its start, after a free trial. */
  billingStartDate?: string | undefined;
  /** When it ends, the `end_date` it holds; none: until cancelled. */
  endDate?: string | undefined;
  /** When it ended (cancelled, completed). */
  endedAt?: Date | undefined;
  /**
   * When its benefits start, a trial included: the `start_date` it was created with, a UTC
   * day.
   */
  startDate: string;
}

/** Converts `Dates` values from (`parse`) and to (`serialize`) their JSON form. */
export const DatesSerializer = {
  parse(json: any, path = "$"): Dates {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "activated_at",
        "billing_start_date",
        "end_date",
        "ended_at",
        "start_date",
      ]),
      activatedAt:
        json["activated_at"] != null
          ? decodeDateTime(json["activated_at"], path, "activated_at")
          : undefined,
      billingStartDate:
        json["billing_start_date"] != null
          ? decodeString(json["billing_start_date"], path, "billing_start_date")
          : undefined,
      endDate:
        json["end_date"] != null
          ? decodeString(json["end_date"], path, "end_date")
          : undefined,
      endedAt:
        json["ended_at"] != null
          ? decodeDateTime(json["ended_at"], path, "ended_at")
          : undefined,
      startDate: decodeString(json["start_date"], path, "start_date"),
    };
  },

  serialize(value: Dates): any {
    return {
      ...extraProperties(value, [
        "activatedAt",
        "billingStartDate",
        "endDate",
        "endedAt",
        "startDate",
      ]),
      activated_at: value.activatedAt,
      billing_start_date: value.billingStartDate,
      end_date: value.endDate,
      ended_at: value.endedAt,
      start_date: value.startDate,
    };
  },
};
