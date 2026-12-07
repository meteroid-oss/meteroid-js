// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath } from "../decode.js";
import {
  type PresentedRetentionOffer,
  PresentedRetentionOfferSerializer,
} from "./presentedRetentionOffer.js";
/** The reason recorded. */
export interface CancellationReasonRecorded {
  /** Show it, then accept it or confirm the cancellation. Without one, confirm. */
  retentionOffer?: PresentedRetentionOffer | undefined;
}

/** Converts `CancellationReasonRecorded` values from (`parse`) and to (`serialize`) their JSON form. */
export const CancellationReasonRecordedSerializer = {
  parse(json: any, path = "$"): CancellationReasonRecorded {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["retention_offer"]),
      retentionOffer:
        json["retention_offer"] != null
          ? PresentedRetentionOfferSerializer.parse(
              json["retention_offer"],
              decodePath(path, "retention_offer")
            )
          : undefined,
    };
  },

  serialize(value: CancellationReasonRecorded): any {
    return {
      ...extraProperties(value, ["retentionOffer"]),
      retention_offer:
        value.retentionOffer != null
          ? PresentedRetentionOfferSerializer.serialize(value.retentionOffer)
          : undefined,
    };
  },
};
