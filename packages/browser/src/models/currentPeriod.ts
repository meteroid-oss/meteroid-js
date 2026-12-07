// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** The billing period the subscription is in. */
export interface CurrentPeriod {
  /** Exclusive; none for a subscription not billed by period yet. */
  end?: string | undefined;
  /** Its first day. */
  start: string;
}

/** Converts `CurrentPeriod` values from (`parse`) and to (`serialize`) their JSON form. */
export const CurrentPeriodSerializer = {
  parse(json: any, path = "$"): CurrentPeriod {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["end", "start"]),
      end: json["end"] != null ? decodeString(json["end"], path, "end") : undefined,
      start: decodeString(json["start"], path, "start"),
    };
  },

  serialize(value: CurrentPeriod): any {
    return {
      ...extraProperties(value, ["end", "start"]),
      end: value.end,
      start: value.start,
    };
  },
};
