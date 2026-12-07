// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeInteger,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type SubLineTier, SubLineTierSerializer } from "./subLineTier.js";
/** A part of a line: a tier of a seat or usage price, a package, a rate of one dimension value. */
export interface SubLine {
  /** In minor units, before discounts and tax. */
  amount: number;
  /** The dimension values a rate by dimension priced. */
  dimensions?: { [key: string]: string } | undefined;
  /** Its id within its line: a credit note credits it by it (`lines[].sub_lines[].id`). */
  id: string;
  /** As printed (`First 1000`, `Next 4000`, `Packs of 100`…). */
  name: string;
  /** The units it prices, as a decimal string. */
  quantity: string;
  /** A package price's usage before it was rounded up to whole packages. */
  rawUsage?: string | undefined;
  /** The tier it prices, on a tiered or volume price. */
  tier?: SubLineTier | undefined;
  /** In the currency's major unit. */
  unitPrice: string;
}

/** Converts `SubLine` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubLineSerializer = {
  parse(json: any, path = "$"): SubLine {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "dimensions",
        "id",
        "name",
        "quantity",
        "raw_usage",
        "tier",
        "unit_price",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      dimensions:
        json["dimensions"] != null
          ? decodeMap(
              json["dimensions"],
              path,
              "dimensions",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      id: decodeString(json["id"], path, "id"),
      name: decodeString(json["name"], path, "name"),
      quantity: decodeString(json["quantity"], path, "quantity"),
      rawUsage:
        json["raw_usage"] != null
          ? decodeString(json["raw_usage"], path, "raw_usage")
          : undefined,
      tier:
        json["tier"] != null
          ? SubLineTierSerializer.parse(json["tier"], decodePath(path, "tier"))
          : undefined,
      unitPrice: decodeString(json["unit_price"], path, "unit_price"),
    };
  },

  serialize(value: SubLine): any {
    return {
      ...extraProperties(value, [
        "amount",
        "dimensions",
        "id",
        "name",
        "quantity",
        "rawUsage",
        "tier",
        "unitPrice",
      ]),
      amount: value.amount,
      dimensions: value.dimensions,
      id: value.id,
      name: value.name,
      quantity: value.quantity,
      raw_usage: value.rawUsage,
      tier: value.tier != null ? SubLineTierSerializer.serialize(value.tier) : undefined,
      unit_price: value.unitPrice,
    };
  },
};
