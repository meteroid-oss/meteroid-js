// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type MetricRef, MetricRefSerializer } from "./metricRef.js";
import { type UsageAmount, UsageAmountSerializer } from "./usageAmount.js";
import { type UsageGroup, UsageGroupSerializer } from "./usageGroup.js";
/** One metric's usage over the report's range. */
export interface MetricUsage {
  /**
   * Beta, on a subscription's current period only: what the usage adds so far to its next
   * invoice, before discounts and credits; empty while it bills nothing (a free trial).
   */
  costs?: UsageAmount[] | undefined;
  /** The usage by the values of the metric's dimensions. */
  groups: UsageGroup[];
  /** The metric. */
  metric: MetricRef;
  /** The metric's name. */
  name: string;
  /**
   * Beta: what `costs` would reach at that pace, each usage window priced whole as its invoice
   * prices it (tiers and volumes included). Usage priced in credit counts its credits: the
   * money billed once the wallet runs out is not projected.
   */
  projectedCosts?: UsageAmount[] | undefined;
  /**
   * Beta, on a subscription's current period only: `quantity` at its pace so far, at the
   * period's end. Sums and counts grow linearly; max, latest, mean and unique counts stay as
   * they are. Absent until an hour and 5% of every usage window have elapsed.
   */
  projectedQuantity?: string | undefined;
  /** The usage, aggregated as the metric aggregates. */
  quantity: string;
}

/** Converts `MetricUsage` values from (`parse`) and to (`serialize`) their JSON form. */
export const MetricUsageSerializer = {
  parse(json: any, path = "$"): MetricUsage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "costs",
        "groups",
        "metric",
        "name",
        "projected_costs",
        "projected_quantity",
        "quantity",
      ]),
      costs:
        json["costs"] != null
          ? decodeList(json["costs"], path, "costs", (item: any, p: string, i: number) =>
              UsageAmountSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      groups: decodeList(
        json["groups"],
        path,
        "groups",
        (item: any, p: string, i: number) =>
          UsageGroupSerializer.parse(item, decodePath(p, i))
      ),
      metric: MetricRefSerializer.parse(json["metric"], decodePath(path, "metric")),
      name: decodeString(json["name"], path, "name"),
      projectedCosts:
        json["projected_costs"] != null
          ? decodeList(
              json["projected_costs"],
              path,
              "projected_costs",
              (item: any, p: string, i: number) =>
                UsageAmountSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      projectedQuantity:
        json["projected_quantity"] != null
          ? decodeString(json["projected_quantity"], path, "projected_quantity")
          : undefined,
      quantity: decodeString(json["quantity"], path, "quantity"),
    };
  },

  serialize(value: MetricUsage): any {
    return {
      ...extraProperties(value, [
        "costs",
        "groups",
        "metric",
        "name",
        "projectedCosts",
        "projectedQuantity",
        "quantity",
      ]),
      costs:
        value.costs != null
          ? value.costs.map((item: any) => UsageAmountSerializer.serialize(item))
          : undefined,
      groups: value.groups.map((item: any) => UsageGroupSerializer.serialize(item)),
      metric: MetricRefSerializer.serialize(value.metric),
      name: value.name,
      projected_costs:
        value.projectedCosts != null
          ? value.projectedCosts.map((item: any) => UsageAmountSerializer.serialize(item))
          : undefined,
      projected_quantity: value.projectedQuantity,
      quantity: value.quantity,
    };
  },
};
