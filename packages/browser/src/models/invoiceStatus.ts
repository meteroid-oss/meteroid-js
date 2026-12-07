// this file is @generated
import { decodeString } from "../decode.js";
/**
 * Where an invoice is in its life: `draft`, still computed, its lines following the usage until
 * it is finalized; `finalized`, issued; `uncollectible`, issued then written off; `void`, issued
 * then cancelled; `closed`, never issued (a period that settled with nothing to bill, or a draft
 * deleted).
 */
export const InvoiceStatus = {
  Draft: "draft",
  Finalized: "finalized",
  Uncollectible: "uncollectible",
  Void: "void",
  Closed: "closed",
} as const;
export type InvoiceStatus =
  | (typeof InvoiceStatus)[keyof typeof InvoiceStatus]
  | (string & {});

/** Converts `InvoiceStatus` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceStatusSerializer = {
  parse(json: any, path = "$"): InvoiceStatus {
    return decodeString(json, path);
  },

  serialize(value: InvoiceStatus): any {
    return value;
  },
};
