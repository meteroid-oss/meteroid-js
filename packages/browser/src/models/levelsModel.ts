// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath, decodeString } from "../decode.js";
import { type Level, LevelSerializer } from "./level.js";
/** Levels a buyer picks between, fewest units first. */
export interface LevelsModel {
  /** 1 to 100 levels, `included` strictly ascending. */
  levels: Level[];
  /** `levels`: names this variant of `PriceModel`. */
  type: "levels";
}

/** Converts `LevelsModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const LevelsModelSerializer = {
  parse(json: any, path = "$"): LevelsModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["levels", "type"]),
      levels: decodeList(
        json["levels"],
        path,
        "levels",
        (item: any, p: string, i: number) => LevelSerializer.parse(item, decodePath(p, i))
      ),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "levels")
          : "levels",
    };
  },

  serialize(value: LevelsModel): any {
    return {
      ...extraProperties(value, ["levels", "type"]),
      levels: value.levels.map((item: any) => LevelSerializer.serialize(item)),
      type: value.type ?? "levels",
    };
  },
};
