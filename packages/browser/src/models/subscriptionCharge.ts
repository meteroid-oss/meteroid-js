// this file is @generated
import { extraProperties, pickProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
import { type Charge, ChargeSerializer } from "./charge.js";
import { type ChargeOrigin, ChargeOriginSerializer } from "./chargeOrigin.js";
import { type PriceComponentId, PriceComponentIdSerializer } from "./priceComponentId.js";
import {
  type SubscriptionPriceComponentId,
  SubscriptionPriceComponentIdSerializer,
} from "./subscriptionPriceComponentId.js";
/**
 * A charge the subscription bills, as a plan's charge reads: its one price is the one this
 * subscription is billed (`*`, in its currency and cadence).
 */
export interface SubscriptionCharge extends Charge {
  /** The add-on of a charge from an add-on. */
  addOn?: AddOnRef | undefined;
  /**
   * The subscription's charge, `sub_price_…`, the same across its price changes: what a
   * timeline edit names by `charge` (a phase pricing it, a dated discount). Absent on an
   * add-on's charge.
   */
  id?: SubscriptionPriceComponentId | undefined;
  /** Where the charge comes from. */
  origin: ChargeOrigin;
  /**
   * The plan charge it bills, `price_…`: what a phase names by `plan_charge`. Absent on a
   * charge added beside the plan and on an add-on's.
   */
  planCharge?: PriceComponentId | undefined;
}

/** Converts `SubscriptionCharge` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscriptionChargeSerializer = {
  parse(json: any, path = "$"): SubscriptionCharge {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "add_on",
        "id",
        "origin",
        "plan_charge",
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      ...pickProperties(ChargeSerializer.parse(json, path), [
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      addOn:
        json["add_on"] != null
          ? AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on"))
          : undefined,
      id:
        json["id"] != null
          ? SubscriptionPriceComponentIdSerializer.parse(
              json["id"],
              decodePath(path, "id")
            )
          : undefined,
      origin: ChargeOriginSerializer.parse(json["origin"], decodePath(path, "origin")),
      planCharge:
        json["plan_charge"] != null
          ? PriceComponentIdSerializer.parse(
              json["plan_charge"],
              decodePath(path, "plan_charge")
            )
          : undefined,
    };
  },

  serialize(value: SubscriptionCharge): any {
    return {
      ...extraProperties(value, [
        "addOn",
        "id",
        "origin",
        "planCharge",
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      ...pickProperties(ChargeSerializer.serialize(value), [
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      add_on: value.addOn != null ? AddOnRefSerializer.serialize(value.addOn) : undefined,
      id:
        value.id != null
          ? SubscriptionPriceComponentIdSerializer.serialize(value.id)
          : undefined,
      origin: ChargeOriginSerializer.serialize(value.origin),
      plan_charge:
        value.planCharge != null
          ? PriceComponentIdSerializer.serialize(value.planCharge)
          : undefined,
    };
  },
};
