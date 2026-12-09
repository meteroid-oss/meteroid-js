// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type DimensionRate, DimensionRateSerializer } from "./dimensionRate.js";
import { type Unmatched, UnmatchedSerializer } from "./unmatched.js";
/** Usage rated by its dimensions at rates the price holds, the most specific key winning. */
export interface DimensionRatesModel {
  /** The usage event properties the rates are keyed by, in key order: 1 to 4. */
  dimensions: string[];
  /** What happens to usage no rate matches; `hold` when left out. */
  onUnmatched?: Unmatched | undefined;
  /** 1,000 rates at most. */
  rates: DimensionRate[];
  /** `dimension_rates`: names this variant of `PriceModel`. */
  type: "dimension_rates";
  /** Rates are per this many units (1000000: per 1M tokens). */
  unitSize?: string | undefined;
}

/** Converts `DimensionRatesModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const DimensionRatesModelSerializer = {
  parse(json: any, path = "$"): DimensionRatesModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "dimensions",
        "on_unmatched",
        "rates",
        "type",
        "unit_size",
      ]),
      dimensions: decodeList(
        json["dimensions"],
        path,
        "dimensions",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      onUnmatched:
        json["on_unmatched"] != null
          ? UnmatchedSerializer.parse(
              json["on_unmatched"],
              decodePath(path, "on_unmatched")
            )
          : undefined,
      rates: decodeList(json["rates"], path, "rates", (item: any, p: string, i: number) =>
        DimensionRateSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "dimension_rates")
          : "dimension_rates",
      unitSize:
        json["unit_size"] != null
          ? decodeString(json["unit_size"], path, "unit_size")
          : undefined,
    };
  },

  serialize(value: DimensionRatesModel): any {
    return {
      ...extraProperties(value, [
        "dimensions",
        "onUnmatched",
        "rates",
        "type",
        "unitSize",
      ]),
      dimensions: value.dimensions,
      on_unmatched:
        value.onUnmatched != null
          ? UnmatchedSerializer.serialize(value.onUnmatched)
          : undefined,
      rates: value.rates.map((item: any) => DimensionRateSerializer.serialize(item)),
      type: value.type ?? "dimension_rates",
      unit_size: value.unitSize,
    };
  },
};
