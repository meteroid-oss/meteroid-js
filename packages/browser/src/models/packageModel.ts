// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodeString } from "../decode.js";
/** Units sold by packages, a started one billed whole. */
export interface PackageModel {
  /** Per package, a decimal string in the currency's major unit. */
  packagePrice: string;
  /** Units a package holds, 1 or more. */
  packageSize: number;
  /** `package`: names this variant of `PriceModel`. */
  type: "package";
}

/** Converts `PackageModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const PackageModelSerializer = {
  parse(json: any, path = "$"): PackageModel {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["package_price", "package_size", "type"]),
      packagePrice: decodeString(json["package_price"], path, "package_price"),
      packageSize: decodeInteger(json["package_size"], path, "package_size"),
      type:
        json["type"] != null
          ? (decodeString(json["type"], path, "type") as "package")
          : "package",
    };
  },

  serialize(value: PackageModel): any {
    return {
      ...extraProperties(value, ["packagePrice", "packageSize", "type"]),
      package_price: value.packagePrice,
      package_size: value.packageSize,
      type: value.type ?? "package",
    };
  },
};
