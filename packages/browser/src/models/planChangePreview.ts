// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ChargeChange, ChargeChangeSerializer } from "./chargeChange.js";
import { type Direction, DirectionSerializer } from "./direction.js";
import { type PlanChangeLevel, PlanChangeLevelSerializer } from "./planChangeLevel.js";
import {
  type PlanChangeProration,
  PlanChangeProrationSerializer,
} from "./planChangeProration.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
/** What a plan change would do, nothing written. */
export interface PlanChangePreview {
  /**
   * True when it would apply at once (an upgrade, prorated); otherwise it is scheduled for the
   * period's end.
   */
  appliesNow: boolean;
  charges: ChargeChange[];
  /** ISO 4217. */
  currency: string;
  direction: Direction;
  /** The day it would take effect. */
  effectiveDate: string;
  levels?: PlanChangeLevel[] | undefined;
  /** The plan and option moved to. */
  plan: PlanRef;
  planName: string;
  /** Present when it applies at once. */
  proration?: PlanChangeProration | undefined;
}

/** Converts `PlanChangePreview` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangePreviewSerializer = {
  parse(json: any, path = "$"): PlanChangePreview {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "applies_now",
        "charges",
        "currency",
        "direction",
        "effective_date",
        "levels",
        "plan",
        "plan_name",
        "proration",
      ]),
      appliesNow: decodeBoolean(json["applies_now"], path, "applies_now"),
      charges: decodeList(
        json["charges"],
        path,
        "charges",
        (item: any, p: string, i: number) =>
          ChargeChangeSerializer.parse(item, decodePath(p, i))
      ),
      currency: decodeString(json["currency"], path, "currency"),
      direction: DirectionSerializer.parse(
        json["direction"],
        decodePath(path, "direction")
      ),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      levels:
        json["levels"] != null
          ? decodeList(
              json["levels"],
              path,
              "levels",
              (item: any, p: string, i: number) =>
                PlanChangeLevelSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      planName: decodeString(json["plan_name"], path, "plan_name"),
      proration:
        json["proration"] != null
          ? PlanChangeProrationSerializer.parse(
              json["proration"],
              decodePath(path, "proration")
            )
          : undefined,
    };
  },

  serialize(value: PlanChangePreview): any {
    return {
      ...extraProperties(value, [
        "appliesNow",
        "charges",
        "currency",
        "direction",
        "effectiveDate",
        "levels",
        "plan",
        "planName",
        "proration",
      ]),
      applies_now: value.appliesNow,
      charges: value.charges.map((item: any) => ChargeChangeSerializer.serialize(item)),
      currency: value.currency,
      direction: DirectionSerializer.serialize(value.direction),
      effective_date: value.effectiveDate,
      levels:
        value.levels != null
          ? value.levels.map((item: any) => PlanChangeLevelSerializer.serialize(item))
          : undefined,
      plan: PlanRefSerializer.serialize(value.plan),
      plan_name: value.planName,
      proration:
        value.proration != null
          ? PlanChangeProrationSerializer.serialize(value.proration)
          : undefined,
    };
  },
};
