// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type CardExtra, CardExtraSerializer } from "./cardExtra.js";
import { type CardLevels, CardLevelsSerializer } from "./cardLevels.js";
/** What a card reads as its price. */
export interface CardPrice {
  /** How often it bills; absent for a plan billing only usage or one-time charges. */
  cadence?: Cadence | undefined;
  /** The card's items in the order they read, one of them its `lead`. */
  extras: CardExtra[];
  /** The price is the lowest of several levels: "from". */
  fromLowest: boolean;
  /** A decimal string in the page's currency: the card's lead price. */
  leadPrice: string;
  /** The usage levels a visitor picks between, the card's amount reading the lowest. */
  levels?: CardLevels | undefined;
  /** `lead_price` per month, for a price billed on a longer period. */
  monthlyEquivalent?: string | undefined;
  /** A charge could not be shown: never read as free. */
  partial: boolean;
  /**
   * The percent saved paying `lead_price` each `cadence` rather than the monthly price each
   * month, whole, rounded down (`"16"`); none unless something is saved.
   */
  savingPercent?: string | undefined;
}

/** Converts `CardPrice` values from (`parse`) and to (`serialize`) their JSON form. */
export const CardPriceSerializer = {
  parse(json: any, path = "$"): CardPrice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "cadence",
        "extras",
        "from_lowest",
        "lead_price",
        "levels",
        "monthly_equivalent",
        "partial",
        "saving_percent",
      ]),
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : undefined,
      extras: decodeList(
        json["extras"],
        path,
        "extras",
        (item: any, p: string, i: number) =>
          CardExtraSerializer.parse(item, decodePath(p, i))
      ),
      fromLowest: decodeBoolean(json["from_lowest"], path, "from_lowest"),
      leadPrice: decodeString(json["lead_price"], path, "lead_price"),
      levels:
        json["levels"] != null
          ? CardLevelsSerializer.parse(json["levels"], decodePath(path, "levels"))
          : undefined,
      monthlyEquivalent:
        json["monthly_equivalent"] != null
          ? decodeString(json["monthly_equivalent"], path, "monthly_equivalent")
          : undefined,
      partial: decodeBoolean(json["partial"], path, "partial"),
      savingPercent:
        json["saving_percent"] != null
          ? decodeString(json["saving_percent"], path, "saving_percent")
          : undefined,
    };
  },

  serialize(value: CardPrice): any {
    return {
      ...extraProperties(value, [
        "cadence",
        "extras",
        "fromLowest",
        "leadPrice",
        "levels",
        "monthlyEquivalent",
        "partial",
        "savingPercent",
      ]),
      cadence:
        value.cadence != null ? CadenceSerializer.serialize(value.cadence) : undefined,
      extras: value.extras.map((item: any) => CardExtraSerializer.serialize(item)),
      from_lowest: value.fromLowest,
      lead_price: value.leadPrice,
      levels:
        value.levels != null ? CardLevelsSerializer.serialize(value.levels) : undefined,
      monthly_equivalent: value.monthlyEquivalent,
      partial: value.partial,
      saving_percent: value.savingPercent,
    };
  },
};
