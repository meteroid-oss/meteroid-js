// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type PageOption, PageOptionSerializer } from "./pageOption.js";
import { type PricingCard, PricingCardSerializer } from "./pricingCard.js";
import { type ProductFamilyRef, ProductFamilyRefSerializer } from "./productFamilyRef.js";
/**
 * A product family's pricing page: its self-serve ladder, one card per plan, priced in one
 * currency and one option.
 */
export interface PricingPage {
  /**
   * One per plan of the ladder sold in the currency or by contacting sales, in ladder order;
   * none for an unlisted plan (`listing.unlisted`).
   */
  cards: PricingCard[];
  /** The currencies a visitor switches between: those the ladder is sold in. */
  currencies: string[];
  /** The currency the page is priced in (ISO 4217). */
  currency: string;
  /** The product family. */
  family: ProductFamilyRef;
  /** The product family's name. */
  name: string;
  /** The alias of the option shown; none when no plan is sold in the currency. */
  option?: string | undefined;
  /** The options a visitor switches between. */
  options: PageOption[];
}

/** Converts `PricingPage` values from (`parse`) and to (`serialize`) their JSON form. */
export const PricingPageSerializer = {
  parse(json: any, path = "$"): PricingPage {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "cards",
        "currencies",
        "currency",
        "family",
        "name",
        "option",
        "options",
      ]),
      cards: decodeList(json["cards"], path, "cards", (item: any, p: string, i: number) =>
        PricingCardSerializer.parse(item, decodePath(p, i))
      ),
      currencies: decodeList(
        json["currencies"],
        path,
        "currencies",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      currency: decodeString(json["currency"], path, "currency"),
      family: ProductFamilyRefSerializer.parse(
        json["family"],
        decodePath(path, "family")
      ),
      name: decodeString(json["name"], path, "name"),
      option:
        json["option"] != null ? decodeString(json["option"], path, "option") : undefined,
      options: decodeList(
        json["options"],
        path,
        "options",
        (item: any, p: string, i: number) =>
          PageOptionSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: PricingPage): any {
    return {
      ...extraProperties(value, [
        "cards",
        "currencies",
        "currency",
        "family",
        "name",
        "option",
        "options",
      ]),
      cards: value.cards.map((item: any) => PricingCardSerializer.serialize(item)),
      currencies: value.currencies,
      currency: value.currency,
      family: ProductFamilyRefSerializer.serialize(value.family),
      name: value.name,
      option: value.option,
      options: value.options.map((item: any) => PageOptionSerializer.serialize(item)),
    };
  },
};
