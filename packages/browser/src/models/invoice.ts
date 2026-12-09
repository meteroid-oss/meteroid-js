// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type DocumentCoupon, DocumentCouponSerializer } from "./documentCoupon.js";
import { type DocumentCustomer, DocumentCustomerSerializer } from "./documentCustomer.js";
import { type DocumentFiles, DocumentFilesSerializer } from "./documentFiles.js";
import { type DocumentLine, DocumentLineSerializer } from "./documentLine.js";
import { type DocumentTax, DocumentTaxSerializer } from "./documentTax.js";
import { type InvoiceStatus, InvoiceStatusSerializer } from "./invoiceStatus.js";
import { type PaymentStatus, PaymentStatusSerializer } from "./paymentStatus.js";
import { type SubscriptionRef, SubscriptionRefSerializer } from "./subscriptionRef.js";
/** An invoice issued to the customer. Amounts are integers in minor units. */
export interface Invoice {
  amountDue: number;
  amountPaid: number;
  appliedCredits: number;
  coupons: DocumentCoupon[];
  currency: string;
  /** The customer as the invoice prints it. */
  customerDetails: DocumentCustomer;
  discount: number;
  dueDate?: string | undefined;
  /** Which files are ready: the PDF at `GET /invoices/{id}/pdf`. */
  files: DocumentFiles;
  finalizedAt?: Date | undefined;
  /** The invoice's id, `inv_…`. */
  id: string;
  invoiceDate: string;
  /** Its lines as billed. Single read only. */
  lines?: DocumentLine[] | undefined;
  /** A note printed on the invoice. */
  memo?: string | undefined;
  /** Its number as printed. */
  number?: string | undefined;
  paidAt?: Date | undefined;
  paymentStatus: PaymentStatus;
  periodEnd?: string | undefined;
  periodStart: string;
  purchaseOrder?: string | undefined;
  /** The payment reference a transfer quotes. */
  reference?: string | undefined;
  status: InvoiceStatus;
  subscription?: SubscriptionRef | undefined;
  subtotal: number;
  tax: number;
  taxInclusive: boolean;
  taxes: DocumentTax[];
  total: number;
  voidedAt?: Date | undefined;
}

/** Converts `Invoice` values from (`parse`) and to (`serialize`) their JSON form. */
export const InvoiceSerializer = {
  parse(json: any, path = "$"): Invoice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount_due",
        "amount_paid",
        "applied_credits",
        "coupons",
        "currency",
        "customer_details",
        "discount",
        "due_date",
        "files",
        "finalized_at",
        "id",
        "invoice_date",
        "lines",
        "memo",
        "number",
        "paid_at",
        "payment_status",
        "period_end",
        "period_start",
        "purchase_order",
        "reference",
        "status",
        "subscription",
        "subtotal",
        "tax",
        "tax_inclusive",
        "taxes",
        "total",
        "voided_at",
      ]),
      amountDue: decodeInteger(json["amount_due"], path, "amount_due"),
      amountPaid: decodeInteger(json["amount_paid"], path, "amount_paid"),
      appliedCredits: decodeInteger(json["applied_credits"], path, "applied_credits"),
      coupons: decodeList(
        json["coupons"],
        path,
        "coupons",
        (item: any, p: string, i: number) =>
          DocumentCouponSerializer.parse(item, decodePath(p, i))
      ),
      currency: decodeString(json["currency"], path, "currency"),
      customerDetails: DocumentCustomerSerializer.parse(
        json["customer_details"],
        decodePath(path, "customer_details")
      ),
      discount: decodeInteger(json["discount"], path, "discount"),
      dueDate:
        json["due_date"] != null
          ? decodeString(json["due_date"], path, "due_date")
          : undefined,
      files: DocumentFilesSerializer.parse(json["files"], decodePath(path, "files")),
      finalizedAt:
        json["finalized_at"] != null
          ? decodeDateTime(json["finalized_at"], path, "finalized_at")
          : undefined,
      id: decodeString(json["id"], path, "id"),
      invoiceDate: decodeString(json["invoice_date"], path, "invoice_date"),
      lines:
        json["lines"] != null
          ? decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
              DocumentLineSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      memo: json["memo"] != null ? decodeString(json["memo"], path, "memo") : undefined,
      number:
        json["number"] != null ? decodeString(json["number"], path, "number") : undefined,
      paidAt:
        json["paid_at"] != null
          ? decodeDateTime(json["paid_at"], path, "paid_at")
          : undefined,
      paymentStatus: PaymentStatusSerializer.parse(
        json["payment_status"],
        decodePath(path, "payment_status")
      ),
      periodEnd:
        json["period_end"] != null
          ? decodeString(json["period_end"], path, "period_end")
          : undefined,
      periodStart: decodeString(json["period_start"], path, "period_start"),
      purchaseOrder:
        json["purchase_order"] != null
          ? decodeString(json["purchase_order"], path, "purchase_order")
          : undefined,
      reference:
        json["reference"] != null
          ? decodeString(json["reference"], path, "reference")
          : undefined,
      status: InvoiceStatusSerializer.parse(json["status"], decodePath(path, "status")),
      subscription:
        json["subscription"] != null
          ? SubscriptionRefSerializer.parse(
              json["subscription"],
              decodePath(path, "subscription")
            )
          : undefined,
      subtotal: decodeInteger(json["subtotal"], path, "subtotal"),
      tax: decodeInteger(json["tax"], path, "tax"),
      taxInclusive: decodeBoolean(json["tax_inclusive"], path, "tax_inclusive"),
      taxes: decodeList(json["taxes"], path, "taxes", (item: any, p: string, i: number) =>
        DocumentTaxSerializer.parse(item, decodePath(p, i))
      ),
      total: decodeInteger(json["total"], path, "total"),
      voidedAt:
        json["voided_at"] != null
          ? decodeDateTime(json["voided_at"], path, "voided_at")
          : undefined,
    };
  },

  serialize(value: Invoice): any {
    return {
      ...extraProperties(value, [
        "amountDue",
        "amountPaid",
        "appliedCredits",
        "coupons",
        "currency",
        "customerDetails",
        "discount",
        "dueDate",
        "files",
        "finalizedAt",
        "id",
        "invoiceDate",
        "lines",
        "memo",
        "number",
        "paidAt",
        "paymentStatus",
        "periodEnd",
        "periodStart",
        "purchaseOrder",
        "reference",
        "status",
        "subscription",
        "subtotal",
        "tax",
        "taxInclusive",
        "taxes",
        "total",
        "voidedAt",
      ]),
      amount_due: value.amountDue,
      amount_paid: value.amountPaid,
      applied_credits: value.appliedCredits,
      coupons: value.coupons.map((item: any) => DocumentCouponSerializer.serialize(item)),
      currency: value.currency,
      customer_details: DocumentCustomerSerializer.serialize(value.customerDetails),
      discount: value.discount,
      due_date: value.dueDate,
      files: DocumentFilesSerializer.serialize(value.files),
      finalized_at: value.finalizedAt,
      id: value.id,
      invoice_date: value.invoiceDate,
      lines:
        value.lines != null
          ? value.lines.map((item: any) => DocumentLineSerializer.serialize(item))
          : undefined,
      memo: value.memo,
      number: value.number,
      paid_at: value.paidAt,
      payment_status: PaymentStatusSerializer.serialize(value.paymentStatus),
      period_end: value.periodEnd,
      period_start: value.periodStart,
      purchase_order: value.purchaseOrder,
      reference: value.reference,
      status: InvoiceStatusSerializer.serialize(value.status),
      subscription:
        value.subscription != null
          ? SubscriptionRefSerializer.serialize(value.subscription)
          : undefined,
      subtotal: value.subtotal,
      tax: value.tax,
      tax_inclusive: value.taxInclusive,
      taxes: value.taxes.map((item: any) => DocumentTaxSerializer.serialize(item)),
      total: value.total,
      voided_at: value.voidedAt,
    };
  },
};
