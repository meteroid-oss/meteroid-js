// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** One price, whatever the quantity (which is 1). */
export interface FlatModel {
  /** A decimal string in the currency's major unit. */
  price: string;
  /** `flat`: names this variant of `PriceModel`. */
  type: "flat";
}

/** Converts `FlatModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const FlatModelSerializer = {
  parse(json: any, path = "$"): FlatModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["price", "type"]),
      price: decodeString(json["price"], path, "price"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "flat")
          : "flat",
    };
  },

  serialize(value: FlatModel): any {
    return {
      ...extraProperties(value, ["price", "type"]),
      price: value.price,
      type: value.type ?? "flat",
    };
  },
};
