// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type ChargePrice, ChargePriceSerializer } from "./chargePrice.js";
import { type Preset, PresetSerializer } from "./preset.js";
import { type Quantity, QuantitySerializer } from "./quantity.js";
import { type Timing, TimingSerializer } from "./timing.js";
/**
 * A product billed by a quantity, on a timing, at its prices. Responses always carry the
 * canonical composition (`quantity`, `timing`, `prices`) with `preset` as a hint; a request
 * may send a `preset` instead of `quantity` and `timing`. A charge without a quantity, a preset
 * or a price includes its product for free.
 */
export interface Charge {
  /** Usage free each period before a per-unit price applies (metered quantities only). */
  included?: string | undefined;
  /** Unique within the version; the product's name when left out. */
  name?: string | undefined;
  /**
   * The common composition the charge reads as; on a request, it fills `quantity` and
   * `timing`.
   */
  preset?: Preset | undefined;
  /**
   * One per option, currency and cadence, 100 at most; ordered by option position, currency,
   * cadence. Empty: the product is included for free.
   */
  prices?: ChargePrice[] | undefined;
  /** The product, by code or id; responses name it by code. */
  product: string;
  /** How many units it bills; none on a charge that includes its product for free. */
  quantity?: Quantity | undefined;
  /** When it bills; left out of a request, as the quantity implies. */
  timing?: Timing | undefined;
}

/** Converts `Charge` values from (`parse`) and to (`serialize`) their JSON form. */
export const ChargeSerializer = {
  parse(json: any, path = "$"): Charge {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      included:
        json["included"] != null
          ? decodeString(json["included"], path, "included")
          : undefined,
      name: json["name"] != null ? decodeString(json["name"], path, "name") : undefined,
      preset:
        json["preset"] != null
          ? PresetSerializer.parse(json["preset"], decodePath(path, "preset"))
          : undefined,
      prices:
        json["prices"] != null
          ? decodeList(
              json["prices"],
              path,
              "prices",
              (item: any, p: string, i: number) =>
                ChargePriceSerializer.parse(item, decodePath(p, i))
            )
          : undefined,
      product: decodeString(json["product"], path, "product"),
      quantity:
        json["quantity"] != null
          ? QuantitySerializer.parse(json["quantity"], decodePath(path, "quantity"))
          : undefined,
      timing:
        json["timing"] != null
          ? TimingSerializer.parse(json["timing"], decodePath(path, "timing"))
          : undefined,
    };
  },

  serialize(value: Charge): any {
    return {
      ...extraProperties(value, [
        "included",
        "name",
        "preset",
        "prices",
        "product",
        "quantity",
        "timing",
      ]),
      included: value.included,
      name: value.name,
      preset: value.preset != null ? PresetSerializer.serialize(value.preset) : undefined,
      prices:
        value.prices != null
          ? value.prices.map((item: any) => ChargePriceSerializer.serialize(item))
          : undefined,
      product: value.product,
      quantity:
        value.quantity != null ? QuantitySerializer.serialize(value.quantity) : undefined,
      timing: value.timing != null ? TimingSerializer.serialize(value.timing) : undefined,
    };
  },
};
