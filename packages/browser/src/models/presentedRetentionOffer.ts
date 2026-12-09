// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import {
  type NextInvoiceChange,
  NextInvoiceChangeSerializer,
} from "./nextInvoiceChange.js";
import {
  type RetentionOfferKind,
  RetentionOfferKindSerializer,
} from "./retentionOfferKind.js";
/** What the customer is offered to stay. */
export interface PresentedRetentionOffer {
  description: string;
  /** A coupon offer's discount, e.g. "20% off your next 3 invoices". */
  discountLabel?: string | undefined;
  /** When the discount or the plan change would apply. */
  effectiveDate?: string | undefined;
  kind: RetentionOfferKind;
  nextInvoice?: NextInvoiceChange | undefined;
  /** A plan change offer's target plan. */
  planName?: string | undefined;
  /** What else the customer should know, e.g. when the regular price applies again. */
  terms?: string | undefined;
  title: string;
}

/** Converts `PresentedRetentionOffer` values from (`parse`) and to (`serialize`) their JSON form. */
export const PresentedRetentionOfferSerializer = {
  parse(json: any, path = "$"): PresentedRetentionOffer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "description",
        "discount_label",
        "effective_date",
        "kind",
        "next_invoice",
        "plan_name",
        "terms",
        "title",
      ]),
      description: decodeString(json["description"], path, "description"),
      discountLabel:
        json["discount_label"] != null
          ? decodeString(json["discount_label"], path, "discount_label")
          : undefined,
      effectiveDate:
        json["effective_date"] != null
          ? decodeString(json["effective_date"], path, "effective_date")
          : undefined,
      kind: RetentionOfferKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      nextInvoice:
        json["next_invoice"] != null
          ? NextInvoiceChangeSerializer.parse(
              json["next_invoice"],
              decodePath(path, "next_invoice")
            )
          : undefined,
      planName:
        json["plan_name"] != null
          ? decodeString(json["plan_name"], path, "plan_name")
          : undefined,
      terms:
        json["terms"] != null ? decodeString(json["terms"], path, "terms") : undefined,
      title: decodeString(json["title"], path, "title"),
    };
  },

  serialize(value: PresentedRetentionOffer): any {
    return {
      ...extraProperties(value, [
        "description",
        "discountLabel",
        "effectiveDate",
        "kind",
        "nextInvoice",
        "planName",
        "terms",
        "title",
      ]),
      description: value.description,
      discount_label: value.discountLabel,
      effective_date: value.effectiveDate,
      kind: RetentionOfferKindSerializer.serialize(value.kind),
      next_invoice:
        value.nextInvoice != null
          ? NextInvoiceChangeSerializer.serialize(value.nextInvoice)
          : undefined,
      plan_name: value.planName,
      terms: value.terms,
      title: value.title,
    };
  },
};
