// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeMap,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type LineBilling, LineBillingSerializer } from "./lineBilling.js";
import { type LineCredits, LineCreditsSerializer } from "./lineCredits.js";
import { type LineKind, LineKindSerializer } from "./lineKind.js";
import { type ProductRef, ProductRefSerializer } from "./productRef.js";
import { type SubLine, SubLineSerializer } from "./subLine.js";
/** A line of a document, as it was billed. */
export interface DocumentLine {
  /** In minor units, before discounts and tax. */
  amount: number;
  /** How the charge it bills recurs; absent on a line written by hand. */
  billing?: LineBilling | undefined;
  /** The credit unit its usage is priced in, and what the customer's credits covered. */
  credits?: LineCredits | undefined;
  /** Printed under its name; absent when blank. */
  description?: string | undefined;
  /** The values of the dimensions a usage line is grouped by. */
  dimensions?: { [key: string]: string } | undefined;
  /** The day after the last it bills: the period is `[start_date, end_date)`. */
  endDate: string;
  /**
   * Its id within its document: a credit note names the invoice lines it credits by it, and a
   * draft's edit the lines it keeps. A preview's lines have ids of their own, never issued.
   */
  id: string;
  /** What the line bills. */
  kind: LineKind;
  /**
   * What one unit costs for a whole period, in the currency's major unit: `unit_price` on a
   * line billed whole; absent on a prorated line whose units are not all priced alike.
   */
  listUnitPrice?: string | undefined;
  /** As printed: the charge's name, or the name a line written by hand was given. */
  name: string;
  /** The product billed; absent on a line written by hand. */
  product?: ProductRef | undefined;
  /** Billed for part of its period only (a change mid-period, a first period started late). */
  prorated: boolean;
  /** Absent on a line its `sub_lines` add up (tiers, packages, dimension rates). */
  quantity?: string | undefined;
  /** The first day the line bills. */
  startDate: string;
  /** Tiers, packages or dimension rates the line adds up. */
  subLines?: SubLine[] | undefined;
  /** The tax on `taxable_amount`, in minor units. */
  tax: number;
  /** A percentage as a decimal string: `"20"` is 20%. */
  taxRate: string;
  /** What is taxed of `amount`, discounts and promotional credit taken off. */
  taxableAmount: number;
  /** `taxable_amount + tax`. */
  total: number;
  /**
   * What each unit bills, in the currency's major unit: on a prorated line, `amount` over
   * `quantity`. Absent as `quantity` is.
   */
  unitPrice?: string | undefined;
  /**
   * `unit_price` is a rate of `quantity`, an amount of money: `0.029` bills 2.9% of it.
   * Present on such a line only.
   */
  unitPriceIsRate?: boolean | undefined;
}

/** Converts `DocumentLine` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentLineSerializer = {
  parse(json: any, path = "$"): DocumentLine {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "amount",
        "billing",
        "credits",
        "description",
        "dimensions",
        "end_date",
        "id",
        "kind",
        "list_unit_price",
        "name",
        "product",
        "prorated",
        "quantity",
        "start_date",
        "sub_lines",
        "tax",
        "tax_rate",
        "taxable_amount",
        "total",
        "unit_price",
        "unit_price_is_rate",
      ]),
      amount: decodeInteger(json["amount"], path, "amount"),
      billing:
        json["billing"] != null
          ? LineBillingSerializer.parse(json["billing"], decodePath(path, "billing"))
          : undefined,
      credits:
        json["credits"] != null
          ? LineCreditsSerializer.parse(json["credits"], decodePath(path, "credits"))
          : undefined,
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : undefined,
      dimensions:
        json["dimensions"] != null
          ? decodeMap(
              json["dimensions"],
              path,
              "dimensions",
              (entry: any, p: string, key: string) => decodeString(entry, p, key)
            )
          : undefined,
      endDate: decodeString(json["end_date"], path, "end_date"),
      id: decodeString(json["id"], path, "id"),
      kind: LineKindSerializer.parse(json["kind"], decodePath(path, "kind")),
      listUnitPrice:
        json["list_unit_price"] != null
          ? decodeString(json["list_unit_price"], path, "list_unit_price")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      product:
        json["product"] != null
          ? ProductRefSerializer.parse(json["product"], decodePath(path, "product"))
          : undefined,
      prorated: decodeBoolean(json["prorated"], path, "prorated"),
      quantity:
        json["quantity"] != null
          ? decodeString(json["quantity"], path, "quantity")
          : undefined,
      startDate: decodeString(json["start_date"], path, "start_date"),
      subLines:
        json["sub_lines"] != null
          ? decodeList(
              json["sub_lines"],
              path,
              "sub_lines",
              (item: any, p: string, i: number) =>
                SubLineSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      tax: decodeInteger(json["tax"], path, "tax"),
      taxRate: decodeString(json["tax_rate"], path, "tax_rate"),
      taxableAmount: decodeInteger(json["taxable_amount"], path, "taxable_amount"),
      total: decodeInteger(json["total"], path, "total"),
      unitPrice:
        json["unit_price"] != null
          ? decodeString(json["unit_price"], path, "unit_price")
          : undefined,
      unitPriceIsRate:
        json["unit_price_is_rate"] != null
          ? decodeBoolean(json["unit_price_is_rate"], path, "unit_price_is_rate")
          : undefined,
    };
  },

  serialize(value: DocumentLine): any {
    return {
      ...extraProperties(value, [
        "amount",
        "billing",
        "credits",
        "description",
        "dimensions",
        "endDate",
        "id",
        "kind",
        "listUnitPrice",
        "name",
        "product",
        "prorated",
        "quantity",
        "startDate",
        "subLines",
        "tax",
        "taxRate",
        "taxableAmount",
        "total",
        "unitPrice",
        "unitPriceIsRate",
      ]),
      amount: value.amount,
      billing:
        value.billing != null
          ? LineBillingSerializer.serialize(value.billing)
          : undefined,
      credits:
        value.credits != null
          ? LineCreditsSerializer.serialize(value.credits)
          : undefined,
      description: value.description,
      dimensions: value.dimensions,
      end_date: value.endDate,
      id: value.id,
      kind: LineKindSerializer.serialize(value.kind),
      list_unit_price: value.listUnitPrice,
      name: value.name,
      product:
        value.product != null ? ProductRefSerializer.serialize(value.product) : undefined,
      prorated: value.prorated,
      quantity: value.quantity,
      start_date: value.startDate,
      sub_lines:
        value.subLines != null
          ? value.subLines.map((item: any) => SubLineSerializer.serialize(item))
          : undefined,
      tax: value.tax,
      tax_rate: value.taxRate,
      taxable_amount: value.taxableAmount,
      total: value.total,
      unit_price: value.unitPrice,
      unit_price_is_rate: value.unitPriceIsRate,
    };
  },
};
