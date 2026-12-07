// this file is @generated
import { decodeObject } from "../decode.js";
import {
  type DimensionRatesModel,
  DimensionRatesModelSerializer,
} from "./dimensionRatesModel.js";
import { type DynamicModel, DynamicModelSerializer } from "./dynamicModel.js";
import { type FlatModel, FlatModelSerializer } from "./flatModel.js";
import { type GraduatedModel, GraduatedModelSerializer } from "./graduatedModel.js";
import { type LegacyModel, LegacyModelSerializer } from "./legacyModel.js";
import { type LevelsModel, LevelsModelSerializer } from "./levelsModel.js";
import { type PackageModel, PackageModelSerializer } from "./packageModel.js";
import { type PerUnitModel, PerUnitModelSerializer } from "./perUnitModel.js";
import { type PercentageModel, PercentageModelSerializer } from "./percentageModel.js";
import { type RateCardModel, RateCardModelSerializer } from "./rateCardModel.js";
import { type VolumeModel, VolumeModelSerializer } from "./volumeModel.js";

export interface PriceModelPerUnit extends PerUnitModel {
  type: "per_unit";
}
export interface PriceModelGraduated extends GraduatedModel {
  type: "graduated";
}
export interface PriceModelVolume extends VolumeModel {
  type: "volume";
}
export interface PriceModelPackage extends PackageModel {
  type: "package";
}
export interface PriceModelFlat extends FlatModel {
  type: "flat";
}
export interface PriceModelDimensionRates extends DimensionRatesModel {
  type: "dimension_rates";
}
export interface PriceModelRateCard extends RateCardModel {
  type: "rate_card";
}
export interface PriceModelLevels extends LevelsModel {
  type: "levels";
}
export interface PriceModelPercentage extends PercentageModel {
  type: "percentage";
}
export interface PriceModelDynamic extends DynamicModel {
  type: "dynamic";
}
export interface PriceModelLegacy extends LegacyModel {
  type: "legacy";
}

/**
 * How a price turns the quantity into an amount, by `type`. `flat` prices a quantity of 1
 * only; `dimension_rates`, `rate_card`, `levels`, `percentage` and `dynamic` price metered
 * usage only.
 */
export type PriceModel =
  | PriceModelPerUnit
  | PriceModelGraduated
  | PriceModelVolume
  | PriceModelPackage
  | PriceModelFlat
  | PriceModelDimensionRates
  | PriceModelRateCard
  | PriceModelLevels
  | PriceModelPercentage
  | PriceModelDynamic
  | PriceModelLegacy;

/** Converts `PriceModel` values from (`parse`) and to (`serialize`) their JSON form. */
export const PriceModelSerializer = {
  parse(json: any, path = "$"): PriceModel {
    decodeObject(json, path);
    switch (json["type"]) {
      case "per_unit":
        return {
          ...PerUnitModelSerializer.parse(json, path),
          type: "per_unit",
        };
      case "graduated":
        return {
          ...GraduatedModelSerializer.parse(json, path),
          type: "graduated",
        };
      case "volume":
        return {
          ...VolumeModelSerializer.parse(json, path),
          type: "volume",
        };
      case "package":
        return {
          ...PackageModelSerializer.parse(json, path),
          type: "package",
        };
      case "flat":
        return {
          ...FlatModelSerializer.parse(json, path),
          type: "flat",
        };
      case "dimension_rates":
        return {
          ...DimensionRatesModelSerializer.parse(json, path),
          type: "dimension_rates",
        };
      case "rate_card":
        return {
          ...RateCardModelSerializer.parse(json, path),
          type: "rate_card",
        };
      case "levels":
        return {
          ...LevelsModelSerializer.parse(json, path),
          type: "levels",
        };
      case "percentage":
        return {
          ...PercentageModelSerializer.parse(json, path),
          type: "percentage",
        };
      case "dynamic":
        return {
          ...DynamicModelSerializer.parse(json, path),
          type: "dynamic",
        };
      case "legacy":
        return {
          ...LegacyModelSerializer.parse(json, path),
          type: "legacy",
        };
      default:
        // A variant added to the API after this SDK was generated, kept as received.
        return json;
    }
  },

  serialize(value: PriceModel): any {
    switch (value.type) {
      case "per_unit":
        return {
          ...PerUnitModelSerializer.serialize(value),
          type: "per_unit",
        };
      case "graduated":
        return {
          ...GraduatedModelSerializer.serialize(value),
          type: "graduated",
        };
      case "volume":
        return {
          ...VolumeModelSerializer.serialize(value),
          type: "volume",
        };
      case "package":
        return {
          ...PackageModelSerializer.serialize(value),
          type: "package",
        };
      case "flat":
        return {
          ...FlatModelSerializer.serialize(value),
          type: "flat",
        };
      case "dimension_rates":
        return {
          ...DimensionRatesModelSerializer.serialize(value),
          type: "dimension_rates",
        };
      case "rate_card":
        return {
          ...RateCardModelSerializer.serialize(value),
          type: "rate_card",
        };
      case "levels":
        return {
          ...LevelsModelSerializer.serialize(value),
          type: "levels",
        };
      case "percentage":
        return {
          ...PercentageModelSerializer.serialize(value),
          type: "percentage",
        };
      case "dynamic":
        return {
          ...DynamicModelSerializer.serialize(value),
          type: "dynamic",
        };
      case "legacy":
        return {
          ...LegacyModelSerializer.serialize(value),
          type: "legacy",
        };
      default:
        return value;
    }
  },
};
