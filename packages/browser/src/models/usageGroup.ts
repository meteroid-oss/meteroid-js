// this file is @generated
import { extraProperties } from "../json.js";
import { decodeMap, decodeObject, decodeString } from "../decode.js";
/** The usage of one group of a metric's dimensions. */
export interface UsageGroup {
  /** The value of each dimension the metric groups by, by dimension. */
  dimensions: { [key: string]: string };
  /** The group's usage, aggregated as the metric aggregates. */
  quantity: string;
}

/** Converts `UsageGroup` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageGroupSerializer = {
  parse(json: any, path = "$"): UsageGroup {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["dimensions", "quantity"]),
      dimensions: decodeMap(
        json["dimensions"],
        path,
        "dimensions",
        (entry: any, p: string, key: string) => decodeString(entry, p, key)
      ),
      quantity: decodeString(json["quantity"], path, "quantity"),
    };
  },

  serialize(value: UsageGroup): any {
    return {
      ...extraProperties(value, ["dimensions", "quantity"]),
      dimensions: value.dimensions,
      quantity: value.quantity,
    };
  },
};
