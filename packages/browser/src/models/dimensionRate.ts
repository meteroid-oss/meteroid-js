// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A rate of a dimension rates price: the usage whose dimensions match `key`, at `unit_price`. */
export interface DimensionRate {
  /**
   * A pattern per dimension, in the order of the price's `dimensions`: a value, a prefix
   * ending in `*`, or `*`. Two rates never share a key.
   */
  key: string[];
  /** A name for the rate, kept with it. */
  label?: string | undefined;
  /** Per `unit_size` units, a decimal string in the currency's major unit. */
  unitPrice: string;
}

/** Converts `DimensionRate` values from (`parse`) and to (`serialize`) their JSON form. */
export const DimensionRateSerializer = {
  parse(json: any, path = "$"): DimensionRate {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["key", "label", "unit_price"]),
      key: decodeList(json["key"], path, "key", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
      label:
        json["label"] != null ? decodeString(json["label"], path, "label") : undefined,
      unitPrice: decodeString(json["unit_price"], path, "unit_price"),
    };
  },

  serialize(value: DimensionRate): any {
    return {
      ...extraProperties(value, ["key", "label", "unitPrice"]),
      key: value.key,
      label: value.label,
      unit_price: value.unitPrice,
    };
  },
};
