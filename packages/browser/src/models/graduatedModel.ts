// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Tier, TierSerializer } from "./tier.js";
/** Each unit priced by the tier it falls in. */
export interface GraduatedModel {
  /** 1 to 100 tiers, the first starting at unit 0, ascending. */
  tiers: Tier[];
  /** `graduated`: names this variant of `PriceModel`. */
  type: "graduated";
}

/** Converts `GraduatedModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const GraduatedModelSerializer = {
  parse(json: any, path = "$"): GraduatedModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["tiers", "type"]),
      tiers: decodeList(json["tiers"], path, "tiers", (item: any, p: string, i: number) =>
        TierSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "graduated")
          : "graduated",
    };
  },

  serialize(value: GraduatedModel): any {
    return {
      ...extraProperties(value, ["tiers", "type"]),
      tiers: value.tiers.map((item: any) => TierSerializer.serialize(item)),
      type: value.type ?? "graduated",
    };
  },
};
