// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What a metric's usage is: a quantity, or an amount of money in the subscription's currency.
 * The portal and pricing pages show money as amounts; a percentage or a price from events bills
 * the sum as an amount either way.
 */
export const MetricMeasure = {
  Quantity: "quantity",
  Money: "money",
} as const;
export type MetricMeasure =
  | (typeof MetricMeasure)[keyof typeof MetricMeasure]
  | (string & {});

/** Converts `MetricMeasure` values from (`parse`) and to (`serialize`) their JSON form. */
export const MetricMeasureSerializer = {
  parse(json: any, path = "$"): MetricMeasure {
    return decodeString(json, path);
  },

  serialize(value: MetricMeasure): any {
    return value;
  },
};
