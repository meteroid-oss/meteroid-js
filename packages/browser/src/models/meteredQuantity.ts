// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** Usage measured by a metric. */
export interface MeteredQuantity {
  /** The metric, by code or id. */
  metric: string;
  /** `metered`: names this variant of `Quantity`. */
  type: "metered";
}

/** Converts `MeteredQuantity` values from (`parse`) and to (`serialize`) their JSON form. */
export const MeteredQuantitySerializer = {
  parse(json: any, path = "$"): MeteredQuantity {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["metric", "type"]),
      metric: decodeString(json["metric"], path, "metric"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "metered")
          : "metered",
    };
  },

  serialize(value: MeteredQuantity): any {
    return {
      ...extraProperties(value, ["metric", "type"]),
      metric: value.metric,
      type: value.type ?? "metered",
    };
  },
};
