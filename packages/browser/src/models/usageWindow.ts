// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeObject } from "../decode.js";
/** The period a limit counted from events counts usage over. */
export interface UsageWindow {
  /** Exclusive: the next reset. Absent for a limit that never resets. */
  end?: Date | undefined;
  start: Date;
}

/** Converts `UsageWindow` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageWindowSerializer = {
  parse(json: any, path = "$"): UsageWindow {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["end", "start"]),
      end: json["end"] != null ? decodeDateTime(json["end"], path, "end") : undefined,
      start: decodeDateTime(json["start"], path, "start"),
    };
  },

  serialize(value: UsageWindow): any {
    return {
      ...extraProperties(value, ["end", "start"]),
      end: value.end,
      start: value.start,
    };
  },
};
