// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeList, decodeObject, decodeString } from "../decode.js";
/** A usage-levels charge of the new plan, on the level the change lands on. */
export interface PlanChangeLevel {
  /** The levels to choose from, by units included, fewest first. */
  choices: number[];
  /** The units included at the level the change lands on. */
  included: number;
  name: string;
  /** The product's code: the key of `levels` in the request. */
  product: string;
}

/** Converts `PlanChangeLevel` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangeLevelSerializer = {
  parse(json: any, path = "$"): PlanChangeLevel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["choices", "included", "name", "product"]),
      choices: decodeList(
        json["choices"],
        path,
        "choices",
        (item: any, p: string, i: number) => decodeInteger(item, p, i)
      ),
      included: decodeInteger(json["included"], path, "included"),
      name: decodeString(json["name"], path, "name"),
      product: decodeString(json["product"], path, "product"),
    };
  },

  serialize(value: PlanChangeLevel): any {
    return {
      ...extraProperties(value, ["choices", "included", "name", "product"]),
      choices: value.choices,
      included: value.included,
      name: value.name,
      product: value.product,
    };
  },
};
