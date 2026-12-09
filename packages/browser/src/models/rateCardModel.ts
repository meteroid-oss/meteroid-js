// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type DimensionRate, DimensionRateSerializer } from "./dimensionRate.js";
/** Usage rated by a rate card's dated rates. */
export interface RateCardModel {
  /** Scales every rate of the card (1.2: 20% over the card). */
  multiplier?: string | undefined;
  /**
   * The price's own rate for these exact keys, in the card's dimensions, unscaled: it wins over
   * the card's entry of the same key, never over a more specific one.
   */
  overrides?: DimensionRate[] | undefined;
  /** The rate card, by code or id. */
  rateCard: string;
  /** `rate_card`: names this variant of `PriceModel`. */
  type: "rate_card";
}

/** Converts `RateCardModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const RateCardModelSerializer = {
  parse(json: any, path = "$"): RateCardModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["multiplier", "overrides", "rate_card", "type"]),
      multiplier:
        json["multiplier"] != null
          ? decodeString(json["multiplier"], path, "multiplier")
          : undefined,
      overrides:
        json["overrides"] != null
          ? decodeList(
              json["overrides"],
              path,
              "overrides",
              (item: any, p: string, i: number) =>
                DimensionRateSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      rateCard: decodeString(json["rate_card"], path, "rate_card"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "rate_card")
          : "rate_card",
    };
  },

  serialize(value: RateCardModel): any {
    return {
      ...extraProperties(value, ["multiplier", "overrides", "rateCard", "type"]),
      multiplier: value.multiplier,
      overrides:
        value.overrides != null
          ? value.overrides.map((item: any) => DimensionRateSerializer.serialize(item))
          : undefined,
      rate_card: value.rateCard,
      type: value.type ?? "rate_card",
    };
  },
};
