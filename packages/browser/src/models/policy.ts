// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AtLimit, AtLimitSerializer } from "./atLimit.js";
import { type Reset, ResetSerializer } from "./reset.js";
/**
 * How a limit behaves: when its usage resets and what reaching it does. The feature holds it;
 * a `set` row may give one of its own.
 */
export interface Policy {
  atLimit: AtLimit;
  /**
   * `deny` only: how far past the limit usage is still allowed, a whole percent of the limit
   * (`"10"`); `"0"` when left out.
   */
  gracePercent?: string | undefined;
  /**
   * When the usage counted against the limit starts again from zero. A limit your app counts
   * never resets. `billing_cycle` follows the subscription; with none, each calendar month.
   */
  resets: Reset;
  /** Whole percents of the limit at which an alert is sent (`["80", "100"]`), at most 10. */
  thresholdPercents?: string[] | undefined;
}

/** Converts `Policy` values from (`parse`) and to (`serialize`) their JSON form. */
export const PolicySerializer = {
  parse(json: any, path = "$"): Policy {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "at_limit",
        "grace_percent",
        "resets",
        "threshold_percents",
      ]),
      atLimit: AtLimitSerializer.parse(json["at_limit"], decodePath(path, "at_limit")),
      gracePercent:
        json["grace_percent"] != null
          ? decodeString(json["grace_percent"], path, "grace_percent")
          : undefined,
      resets: ResetSerializer.parse(json["resets"], decodePath(path, "resets")),
      thresholdPercents:
        json["threshold_percents"] != null
          ? decodeList(
              json["threshold_percents"],
              path,
              "threshold_percents",
              (item: any, p: string, i: number) => decodeString(item, p, i)
            )
          : undefined,
    };
  },

  serialize(value: Policy): any {
    return {
      ...extraProperties(value, [
        "atLimit",
        "gracePercent",
        "resets",
        "thresholdPercents",
      ]),
      at_limit: AtLimitSerializer.serialize(value.atLimit),
      grace_percent: value.gracePercent,
      resets: ResetSerializer.serialize(value.resets),
      threshold_percents: value.thresholdPercents,
    };
  },
};
