// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeMap, decodeObject, decodeString } from "../decode.js";
/** A move to another plan of the pricing page, or another option of the plan held. */
export interface PlanChange {
  /**
   * The units included on the new plan's usage-levels charges, by product code: one of the
   * `levels[].choices` the preview lists; the level held (else the lowest) when left out.
   */
  levels?: { [key: string]: number } | undefined;
  /**
   * The option's alias. Left out: the subscription's own when the plan sells it, else the
   * first offered.
   */
  option?: string | null | undefined;
  /**
   * The plan moved to, by code or id, as a pricing page's card names it (`plan.code`,
   * `plan.id`); the plan held to switch its option.
   */
  plan: string;
}

/** Converts `PlanChange` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangeSerializer = {
  parse(json: any, path = "$"): PlanChange {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["levels", "option", "plan"]),
      levels:
        json["levels"] != null
          ? decodeMap(
              json["levels"],
              path,
              "levels",
              (entry: any, p: string, key: string) => decodeInteger(entry, p, key)
            )
          : undefined,
      option:
        json["option"] != null
          ? decodeString(json["option"], path, "option")
          : json["option"],
      plan: decodeString(json["plan"], path, "plan"),
    };
  },

  serialize(value: PlanChange): any {
    return {
      ...extraProperties(value, ["levels", "option", "plan"]),
      levels: value.levels,
      option: value.option,
      plan: value.plan,
    };
  },
};
