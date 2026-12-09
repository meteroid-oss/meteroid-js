// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A price v2's model cannot express (written through API v1 or the dashboard): read only, so a
 * read never fails, and refused on a write. Read it in full with API v1.
 */
export interface LegacyModel {
  /** What v2 cannot express of it. */
  reason: string;
  /** `legacy`: names this variant of `PriceModel`. */
  type: "legacy";
}

/** Converts `LegacyModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const LegacyModelSerializer = {
  parse(json: any, path = "$"): LegacyModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["reason", "type"]),
      reason: decodeString(json["reason"], path, "reason"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "legacy")
          : "legacy",
    };
  },

  serialize(value: LegacyModel): any {
    return {
      ...extraProperties(value, ["reason", "type"]),
      reason: value.reason,
      type: value.type ?? "legacy",
    };
  },
};
