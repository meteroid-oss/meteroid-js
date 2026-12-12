// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type CardLevel, CardLevelSerializer } from "./cardLevel.js";
import { type LevelsMore, LevelsMoreSerializer } from "./levelsMore.js";
import { type MetricMeasure, MetricMeasureSerializer } from "./metricMeasure.js";
/** The usage levels a visitor picks between. */
export interface CardLevels {
  /** By the usage they include, smallest first. */
  levels: CardLevel[];
  /**
   * What its metric measures: for money, a level is an amount in the page's currency and its
   * overage rate a share of the amount past it.
   */
  measures: MetricMeasure;
  /** What the charge counts, as its metric names it. */
  metricName?: string | undefined;
  /**
   * A last stop past the largest level, sold by contacting sales; none when the ladder sells
   * nothing so.
   */
  more?: LevelsMore | undefined;
  /** The charge's name. */
  name: string;
  /** The metric's unit, for several ("tokens"). */
  unitPlural?: string | undefined;
  /** The metric's unit, for one ("token"). */
  unitSingular?: string | undefined;
}

/** Converts `CardLevels` values from (`parse`) and to (`serialize`) their JSON form. */
export const CardLevelsSerializer = {
  parse(json: any, path = "$"): CardLevels {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "levels",
        "measures",
        "metric_name",
        "more",
        "name",
        "unit_plural",
        "unit_singular",
      ]),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) =>
          CardLevelSerializer.parse(item, decodePath(p, i))
      ),
      measures: MetricMeasureSerializer.parse(
        json["measures"],
        decodePath(path, "measures")
      ),
      metricName:
        json["metric_name"] != null
          ? decodeString(json["metric_name"], path, "metric_name")
          : undefined,
      more:
        json["more"] != null
          ? LevelsMoreSerializer.parse(json["more"], decodePath(path, "more"))
          : undefined,
      name: decodeString(json["name"], path, "name"),
      unitPlural:
        json["unit_plural"] != null
          ? decodeString(json["unit_plural"], path, "unit_plural")
          : undefined,
      unitSingular:
        json["unit_singular"] != null
          ? decodeString(json["unit_singular"], path, "unit_singular")
          : undefined,
    };
  },

  serialize(value: CardLevels): any {
    return {
      ...extraProperties(value, [
        "levels",
        "measures",
        "metricName",
        "more",
        "name",
        "unitPlural",
        "unitSingular",
      ]),
      levels: value.levels.map((item: any) => CardLevelSerializer.serialize(item)),
      measures: MetricMeasureSerializer.serialize(value.measures),
      metric_name: value.metricName,
      more: value.more != null ? LevelsMoreSerializer.serialize(value.more) : undefined,
      name: value.name,
      unit_plural: value.unitPlural,
      unit_singular: value.unitSingular,
    };
  },
};
