// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodeString } from "../decode.js";
/** A card's price as written: "0.7%", "of what you invoice". */
export interface CustomCardPrice {
  /** The big figure: "0.7%", "€15,000", "Custom". */
  amount: string;
  /** The line under it: "per year · up to €3M a year". */
  detail?: string | undefined;
  /** A tooltip on `detail`. */
  detailHint?: string | undefined;
  /** The lines below, in place of the computed extras. */
  lines: string[];
}

/** Converts `CustomCardPrice` values from (`parse`) and to (`serialize`) their JSON form. */
export const CustomCardPriceSerializer = {
  parse(json: any, path = "$"): CustomCardPrice {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["amount", "detail", "detail_hint", "lines"]),
      amount: decodeString(json["amount"], path, "amount"),
      detail:
        json["detail"] != null ? decodeString(json["detail"], path, "detail") : undefined,
      detailHint:
        json["detail_hint"] != null
          ? decodeString(json["detail_hint"], path, "detail_hint")
          : undefined,
      lines: decodeList(json["lines"], path, "lines", (item: any, p: string, i: number) =>
        decodeString(item, p, i)
      ),
    };
  },

  serialize(value: CustomCardPrice): any {
    return {
      ...extraProperties(value, ["amount", "detail", "detailHint", "lines"]),
      amount: value.amount,
      detail: value.detail,
      detail_hint: value.detailHint,
      lines: value.lines,
    };
  },
};
