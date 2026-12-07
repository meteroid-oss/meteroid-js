// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Where the levels lead past their largest: sales. */
export interface LevelsMore {
  /** Where to contact sales. */
  contactUrl?: string | undefined;
  /** The sales-led plan of the ladder it leads to; none when it is the card's own. */
  planName?: string | undefined;
}

/** Converts `LevelsMore` values from (`parse`) and to (`serialize`) their JSON form. */
export const LevelsMoreSerializer = {
  parse(json: any, path = "$"): LevelsMore {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["contact_url", "plan_name"]),
      contactUrl:
        json["contact_url"] != null
          ? decodeString(json["contact_url"], path, "contact_url")
          : undefined,
      planName:
        json["plan_name"] != null
          ? decodeString(json["plan_name"], path, "plan_name")
          : undefined,
    };
  },

  serialize(value: LevelsMore): any {
    return {
      ...extraProperties(value, ["contactUrl", "planName"]),
      contact_url: value.contactUrl,
      plan_name: value.planName,
    };
  },
};
