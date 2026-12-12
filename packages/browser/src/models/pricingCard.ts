// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeInteger,
  decodeList,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type AfterTrial, AfterTrialSerializer } from "./afterTrial.js";
import { type CardPrice, CardPriceSerializer } from "./cardPrice.js";
import { type CustomCardPrice, CustomCardPriceSerializer } from "./customCardPrice.js";
import { type PlanRef, PlanRefSerializer } from "./planRef.js";
/** A plan of the ladder as its card reads. */
export interface PricingCard {
  /**
   * With a trial started today: what is billed each period once it ends, the card's base
   * price; none when the price is not shown or has no base.
   */
  afterTrial?: AfterTrial | undefined;
  /** Where a sales-led card's button leads. */
  contactUrl?: string | undefined;
  /** The label of the card's button. */
  ctaLabel?: string | undefined;
  /**
   * Where a self-serve card's button leads: the product family's sign-up URL or Meteroid's
   * hosted checkout, with `plan`, `currency` and `option` (when the plan sells the option
   * shown) as query parameters. For a card with `price.levels`, append `capacity`, the
   * `included` of the level picked. Append the visitor's `utm_*` parameters too, so the
   * purchase is attributed to its campaign. Absent on a sales-led card (see `contact_url`), or
   * while the product family has no sign-up URL.
   */
  ctaUrl?: string | undefined;
  /**
   * The price as the operator wrote it, to show in place of `price` (and of "Custom pricing"
   * when the price is hidden).
   */
  customPrice?: CustomCardPrice | undefined;
  /** Its price is 0 with no other item: nothing to pay. */
  free: boolean;
  /** The price is not shown: `price` is none and the card reads "Custom pricing". */
  hidePrice: boolean;
  /** The lines listed on the card. */
  highlights: string[];
  /** "Everything in <plan>, plus". */
  includesPlanName?: string | undefined;
  /** The plan's name. */
  name: string;
  /** Under the price when the plan does not sell the option shown ("Billed monthly"). */
  optionNote?: string | undefined;
  /** The aliases of the options the plan sells in the currency. */
  options: string[];
  /** The plan, without version or option. */
  plan: PlanRef;
  /** Highlighted. */
  popular: boolean;
  /** Absent when the plan is not sold in the currency, or its price is hidden. */
  price?: CardPrice | undefined;
  /** Sold by contacting sales. */
  salesLed: boolean;
  /** The plan's listing tagline. */
  tagline?: string | undefined;
  /** The trial's length in days, when the plan has one. */
  trialDays?: number | undefined;
}

/** Converts `PricingCard` values from (`parse`) and to (`serialize`) their JSON form. */
export const PricingCardSerializer = {
  parse(json: any, path = "$"): PricingCard {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "after_trial",
        "contact_url",
        "cta_label",
        "cta_url",
        "custom_price",
        "free",
        "hide_price",
        "highlights",
        "includes_plan_name",
        "name",
        "option_note",
        "options",
        "plan",
        "popular",
        "price",
        "sales_led",
        "tagline",
        "trial_days",
      ]),
      afterTrial:
        json["after_trial"] != null
          ? AfterTrialSerializer.parse(
              json["after_trial"],
              decodePath(path, "after_trial")
            )
          : undefined,
      contactUrl:
        json["contact_url"] != null
          ? decodeString(json["contact_url"], path, "contact_url")
          : undefined,
      ctaLabel:
        json["cta_label"] != null
          ? decodeString(json["cta_label"], path, "cta_label")
          : undefined,
      ctaUrl:
        json["cta_url"] != null
          ? decodeString(json["cta_url"], path, "cta_url")
          : undefined,
      customPrice:
        json["custom_price"] != null
          ? CustomCardPriceSerializer.parse(
              json["custom_price"],
              decodePath(path, "custom_price")
            )
          : undefined,
      free: decodeBoolean(json["free"], path, "free"),
      hidePrice: decodeBoolean(json["hide_price"], path, "hide_price"),
      highlights: decodeList(
        json["highlights"],
        path,
        "highlights",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      includesPlanName:
        json["includes_plan_name"] != null
          ? decodeString(json["includes_plan_name"], path, "includes_plan_name")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      optionNote:
        json["option_note"] != null
          ? decodeString(json["option_note"], path, "option_note")
          : undefined,
      options: decodeList(
        json["options"],
        path,
        "options",
        (item: any, p: string, i: number) => decodeString(item, p, i)
      ),
      plan: PlanRefSerializer.parse(json["plan"], decodePath(path, "plan")),
      popular: decodeBoolean(json["popular"], path, "popular"),
      price:
        json["price"] != null
          ? CardPriceSerializer.parse(json["price"], decodePath(path, "price"))
          : undefined,
      salesLed: decodeBoolean(json["sales_led"], path, "sales_led"),
      tagline:
        json["tagline"] != null
          ? decodeString(json["tagline"], path, "tagline")
          : undefined,
      trialDays:
        json["trial_days"] != null
          ? decodeInteger(json["trial_days"], path, "trial_days")
          : undefined,
    };
  },

  serialize(value: PricingCard): any {
    return {
      ...extraProperties(value, [
        "afterTrial",
        "contactUrl",
        "ctaLabel",
        "ctaUrl",
        "customPrice",
        "free",
        "hidePrice",
        "highlights",
        "includesPlanName",
        "name",
        "optionNote",
        "options",
        "plan",
        "popular",
        "price",
        "salesLed",
        "tagline",
        "trialDays",
      ]),
      after_trial:
        value.afterTrial != null
          ? AfterTrialSerializer.serialize(value.afterTrial)
          : undefined,
      contact_url: value.contactUrl,
      cta_label: value.ctaLabel,
      cta_url: value.ctaUrl,
      custom_price:
        value.customPrice != null
          ? CustomCardPriceSerializer.serialize(value.customPrice)
          : undefined,
      free: value.free,
      hide_price: value.hidePrice,
      highlights: value.highlights,
      includes_plan_name: value.includesPlanName,
      name: value.name,
      option_note: value.optionNote,
      options: value.options,
      plan: PlanRefSerializer.serialize(value.plan),
      popular: value.popular,
      price: value.price != null ? CardPriceSerializer.serialize(value.price) : undefined,
      sales_led: value.salesLed,
      tagline: value.tagline,
      trial_days: value.trialDays,
    };
  },
};
