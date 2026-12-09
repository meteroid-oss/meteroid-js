// this file is @generated
import { extraProperties } from "../json.js";
import { decodeDateTime, decodeList, decodeObject, decodePath } from "../decode.js";
import { type MetricUsage, MetricUsageSerializer } from "./metricUsage.js";
import { type UsageAmount, UsageAmountSerializer } from "./usageAmount.js";
/** Usage by metric over `[from, to)`. */
export interface UsageReport {
  /**
   * On a subscription's current period only: when the reading, quantities included, was
   * computed; it is shared for up to 30 seconds.
   */
  computedAt?: Date | undefined;
  /** The start, inclusive. */
  from: Date;
  /** The usage of each metric. */
  metrics: MetricUsage[];
  /** Beta: the metrics' projected costs added up; absent unless every metric has one. */
  projectedTotals?: UsageAmount[] | undefined;
  /** The end, exclusive. */
  to: Date;
  /** Beta: the metrics' costs added up, per currency or credit unit. */
  totals?: UsageAmount[] | undefined;
}

/** Converts `UsageReport` values from (`parse`) and to (`serialize`) their JSON form. */
export const UsageReportSerializer = {
  parse(json: any, path = "$"): UsageReport {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "computed_at",
        "from",
        "metrics",
        "projected_totals",
        "to",
        "totals",
      ]),
      computedAt:
        json["computed_at"] != null
          ? decodeDateTime(json["computed_at"], path, "computed_at")
          : undefined,
      from: decodeDateTime(json["from"], path, "from"),
      metrics: decodeList(
        json["metrics"],
        path,
        "metrics",
        (item: any, p: string, i: number) =>
          MetricUsageSerializer.parse(item, decodePath(p, i))
      ),
      projectedTotals:
        json["projected_totals"] != null
          ? decodeList(
              json["projected_totals"],
              path,
              "projected_totals",
              (item: any, p: string, i: number) =>
                UsageAmountSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      to: decodeDateTime(json["to"], path, "to"),
      totals:
        json["totals"] != null
          ? decodeList(
              json["totals"],
              path,
              "totals",
              (item: any, p: string, i: number) =>
                UsageAmountSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
    };
  },

  serialize(value: UsageReport): any {
    return {
      ...extraProperties(value, [
        "computedAt",
        "from",
        "metrics",
        "projectedTotals",
        "to",
        "totals",
      ]),
      computed_at: value.computedAt,
      from: value.from,
      metrics: value.metrics.map((item: any) => MetricUsageSerializer.serialize(item)),
      projected_totals:
        value.projectedTotals != null
          ? value.projectedTotals.map((item: any) =>
              UsageAmountSerializer.serialize(item)
            )
          : undefined,
      to: value.to,
      totals:
        value.totals != null
          ? value.totals.map((item: any) => UsageAmountSerializer.serialize(item))
          : undefined,
    };
  },
};
