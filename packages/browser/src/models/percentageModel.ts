// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/**
 * A share of the amount the metric sums (payment volume), in major units of the price currency.
 * A free tier is a credit the plan grants.
 */
export interface PercentageModel {
  /** 2.9 for 2.9%, from 0 to 100. */
  percent: string;
  /** `percentage`: names this variant of `PriceModel`. */
  type: "percentage";
}

/** Converts `PercentageModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const PercentageModelSerializer = {
  parse(json: any, path = "$"): PercentageModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["percent", "type"]),
      percent: decodeString(json["percent"], path, "percent"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "percentage")
          : "percentage",
    };
  },

  serialize(value: PercentageModel): any {
    return {
      ...extraProperties(value, ["percent", "type"]),
      percent: value.percent,
      type: value.type ?? "percentage",
    };
  },
};
