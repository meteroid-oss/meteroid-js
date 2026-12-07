// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodeString } from "../decode.js";
/** An option of the page's switch ("Monthly", "Annual"). */
export interface PageOption {
  /** The option's alias, as `?option=` takes it. */
  alias: string;
  /** What a visitor reads. */
  name: string;
}

/** Converts `PageOption` values from (`parse`) and to (`serialize`) their JSON form. */
export const PageOptionSerializer = {
  parse(json: any, path = "$"): PageOption {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["alias", "name"]),
      alias: decodeString(json["alias"], path, "alias"),
      name: decodeString(json["name"], path, "name"),
    };
  },

  serialize(value: PageOption): any {
    return {
      ...extraProperties(value, ["alias", "name"]),
      alias: value.alias,
      name: value.name,
    };
  },
};
