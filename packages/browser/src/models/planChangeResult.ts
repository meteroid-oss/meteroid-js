// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Direction, DirectionSerializer } from "./direction.js";
import { type PlanChangeStatus, PlanChangeStatusSerializer } from "./planChangeStatus.js";
/** A plan change confirmed. */
export interface PlanChangeResult {
  /** The hosted checkout to send the customer to, when `checkout_required`. */
  checkoutUrl?: string | undefined;
  direction: Direction;
  /** The day it took or takes effect. */
  effectiveDate: string;
  /** True when it was invoiced on a draft the merchant finalizes, not yet payable. */
  invoicePending: boolean;
  /** The change waiting for its date, when `scheduled`. */
  scheduledChange?: string | undefined;
  status: PlanChangeStatus;
}

/** Converts `PlanChangeResult` values from (`parse`) and to (`serialize`) their JSON form. */
export const PlanChangeResultSerializer = {
  parse(json: any, path = "$"): PlanChangeResult {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "checkout_url",
        "direction",
        "effective_date",
        "invoice_pending",
        "scheduled_change",
        "status",
      ]),
      checkoutUrl:
        json["checkout_url"] != null
          ? decodeString(json["checkout_url"], path, "checkout_url")
          : undefined,
      direction: DirectionSerializer.parse(
        json["direction"],
        decodePath(path, "direction")
      ),
      effectiveDate: decodeString(json["effective_date"], path, "effective_date"),
      invoicePending: decodeBoolean(json["invoice_pending"], path, "invoice_pending"),
      scheduledChange:
        json["scheduled_change"] != null
          ? decodeString(json["scheduled_change"], path, "scheduled_change")
          : undefined,
      status: PlanChangeStatusSerializer.parse(
        json["status"],
        decodePath(path, "status")
      ),
    };
  },

  serialize(value: PlanChangeResult): any {
    return {
      ...extraProperties(value, [
        "checkoutUrl",
        "direction",
        "effectiveDate",
        "invoicePending",
        "scheduledChange",
        "status",
      ]),
      checkout_url: value.checkoutUrl,
      direction: DirectionSerializer.serialize(value.direction),
      effective_date: value.effectiveDate,
      invoice_pending: value.invoicePending,
      scheduled_change: value.scheduledChange,
      status: PlanChangeStatusSerializer.serialize(value.status),
    };
  },
};
