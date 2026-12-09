// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Cadence, CadenceSerializer } from "./cadence.js";
import { type CreditGrant, CreditGrantSerializer } from "./creditGrant.js";
import { type PriceCreditUnit, PriceCreditUnitSerializer } from "./priceCreditUnit.js";
import { type PriceModel, PriceModelSerializer } from "./priceModel.js";
/** A price of a charge in an option, a currency and a cadence. */
export interface ChargePrice {
  /** Monthly when left out. */
  cadence?: Cadence | undefined;
  /** The credit unit the price's amounts are in; none: money. */
  creditUnit?: PriceCreditUnit | undefined;
  /**
   * ISO 4217, read upper-case. One price per option, currency and cadence; one cadence per
   * option and currency.
   */
  currency: string;
  /** A credit pack's grant: what one pack bought gives. */
  grant?: CreditGrant | undefined;
  /** How the price turns the charge's quantity into an amount. */
  model: PriceModel;
  /** The option's alias, or `*` for every option of the version. An add-on's are `*`. */
  option?: string | undefined;
}

/** Converts `ChargePrice` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargePriceSerializer = {
  parse(json: any, path = "$"): ChargePrice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "cadence",
        "credit_unit",
        "currency",
        "grant",
        "model",
        "option",
      ]),
      cadence:
        json["cadence"] != null
          ? CadenceSerializer.parse(json["cadence"], decodePath(path, "cadence"))
          : undefined,
      creditUnit:
        json["credit_unit"] != null
          ? PriceCreditUnitSerializer.parse(
              json["credit_unit"],
              decodePath(path, "credit_unit")
            )
          : undefined,
      currency: decodeString(json["currency"], path, "currency"),
      grant:
        json["grant"] != null
          ? CreditGrantSerializer.parse(json["grant"], decodePath(path, "grant"))
          : undefined,
      model: PriceModelSerializer.parse(json["model"], decodePath(path, "model")),
      option:
        json["option"] != null ? decodeString(json["option"], path, "option") : undefined,
    };
  },

  serialize(value: ChargePrice): any {
    return {
      ...extraProperties(value, [
        "cadence",
        "creditUnit",
        "currency",
        "grant",
        "model",
        "option",
      ]),
      cadence:
        value.cadence != null ? CadenceSerializer.serialize(value.cadence) : undefined,
      credit_unit:
        value.creditUnit != null
          ? PriceCreditUnitSerializer.serialize(value.creditUnit)
          : undefined,
      currency: value.currency,
      grant:
        value.grant != null ? CreditGrantSerializer.serialize(value.grant) : undefined,
      model: PriceModelSerializer.serialize(value.model),
      option: value.option,
    };
  },
};
