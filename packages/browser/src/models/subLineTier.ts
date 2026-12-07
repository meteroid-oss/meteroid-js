// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type TierMode, TierModeSerializer } from "./tierMode.js";
/** The tier a subline prices. */
export interface SubLineTier {
  /** The unit the tier starts at. */
  firstUnit: number;
  /** The most the tier bills, its flat fee included, in the currency's major unit. */
  flatCap?: string | undefined;
  /** The tier's flat fee, billed once the quantity reaches it, in the currency's major unit. */
  flatFee?: string | undefined;
  /** Absent for the last tier, which has no upper end. */
  lastUnit?: number | undefined;
  /** How the price reads its tiers. */
  mode: TierMode;
}

/** Converts `SubLineTier` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubLineTierSerializer = {
  parse(json: any, path = "$"): SubLineTier {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "first_unit",
        "flat_cap",
        "flat_fee",
        "last_unit",
        "mode",
      ]),
      firstUnit: decodeInteger(json["first_unit"], path, "first_unit"),
      flatCap:
        json["flat_cap"] != null
          ? decodeString(json["flat_cap"], path, "flat_cap")
          : undefined,
      flatFee:
        json["flat_fee"] != null
          ? decodeString(json["flat_fee"], path, "flat_fee")
          : undefined,
      lastUnit:
        json["last_unit"] != null
          ? decodeInteger(json["last_unit"], path, "last_unit")
          : undefined,
      mode: TierModeSerializer.parse(json["mode"], decodePath(path, "mode")),
    };
  },

  serialize(value: SubLineTier): any {
    return {
      ...extraProperties(value, ["firstUnit", "flatCap", "flatFee", "lastUnit", "mode"]),
      first_unit: value.firstUnit,
      flat_cap: value.flatCap,
      flat_fee: value.flatFee,
      last_unit: value.lastUnit,
      mode: TierModeSerializer.serialize(value.mode),
    };
  },
};
