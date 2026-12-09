// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type ExtraKind, ExtraKindSerializer } from "./extraKind.js";
/** An item of a card, in the order it reads. */
export interface CardExtra {
  /** `price` is per this many units. */
  blockSize?: number | undefined;
  /** How often a recurring item bills. */
  cadence?: Cadence | undefined;
  /** `price` is the lowest rate of its tiers: "from". */
  fromLowest: boolean;
  /** Units free before `price` applies ("3 seats included"), a whole decimal string. */
  included?: string | undefined;
  /** What it prices. */
  kind: ExtraKind;
  /** The card's price: the others read beside it. */
  lead: boolean;
  /** The charge's name; empty for the base price. */
  name: string;
  /**
   * A share of the amount the usage sums, a decimal string: `"0.7"` for 0.7% of it. `price`
   * is then absent.
   */
  percent?: string | undefined;
  /**
   * A decimal string in the page's currency: the base price; per seat or unit; once; a
   * pack's. Absent for usage at a rate card's or by-dimension rates, and levels whose overage
   * varies.
   */
  price?: string | undefined;
  /** What a unit is called ("seat", "request"). */
  unit?: string | undefined;
}

/** Converts `CardExtra` values from (`parse`) and to (`serialize`) their JSON form. */
export const CardExtraSerializer = {
  parse(json: any, path = "$"): CardExtra {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "block_size",
        "cadence",
        "from_lowest",
        "included",
        "kind",
        "lead",
        "name",
        "percent",
        "price",
        "unit",
      ]),
      blockSize:
        json["block_size"] != null
          ? decodeInteger(json["block_size"], path, "block_size")
          : undefined,
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : undefined,
      fromLowest: decodeBoolean(json["from_lowest"], path, "from_lowest"),
      included:
        json["included"] != null
          ? decodeString(json["included"], path, "included")
          : undefined,
      kind: ExtraKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      lead: decodeBoolean(json["lead"], path, "lead"),
      name: decodeString(json["name"], path, "name"),
      percent:
        json["percent"] != null
          ? decodeString(json["percent"], path, "percent")
          : undefined,
      price:
        json["price"] != null ? decodeString(json["price"], path, "price") : undefined,
      unit: json["unit"] != null ? decodeString(json["unit"], path, "unit") : undefined,
    };
  },

  serialize(value: CardExtra): any {
    return {
      ...extraProperties(value, [
        "blockSize",
        "cadence",
        "fromLowest",
        "included",
        "kind",
        "lead",
        "name",
        "percent",
        "price",
        "unit",
      ]),
      block_size: value.blockSize,
      cadence:
        value.cadence != null ? CadenceSerializer.serialize(value.cadence) : undefined,
      from_lowest: value.fromLowest,
      included: value.included,
      kind: ExtraKindSerializer.serialize(value.kind),
      lead: value.lead,
      name: value.name,
      percent: value.percent,
      price: value.price,
      unit: value.unit,
    };
  },
};
