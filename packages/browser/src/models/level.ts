// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A level of a price sold in levels: a fee each period including some usage, with an overage
 * rate beyond it.
 */
export interface Level {
  /** The usage the level includes each period, a whole decimal string. */
  included: string;
  /**
   * Per unit used beyond `included`, billed in arrears; a decimal string in the currency's
   * major unit.
   */
  overageUnitPrice: string;
  /**
   * The level's fee each period, billed in advance; a decimal string in the currency's major
   * unit.
   */
  price: string;
}

/** Converts `Level` values from (`parse`) and to (`serialize`) their JSON form. */
export const LevelSerializer = {
  parse(json: any, path = "$"): Level {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["included", "overage_unit_price", "price"]),
      included: decodeString(json["included"], path, "included"),
      overageUnitPrice: decodeString(
        json["overage_unit_price"],
        path,
        "overage_unit_price"
      ),
      price: decodeString(json["price"], path, "price"),
    };
  },

  serialize(value: Level): any {
    return {
      ...extraProperties(value, ["included", "overageUnitPrice", "price"]),
      included: value.included,
      overage_unit_price: value.overageUnitPrice,
      price: value.price,
    };
  },
};
