// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CountryCode, CountryCodeSerializer } from "./countryCode.js";
/** A postal address; every part may be left out. */
export interface Address {
  /** The city or locality. */
  city?: string | undefined;
  /** ISO 3166-1 alpha-2. */
  country?: CountryCode | undefined;
  /** The street and number. */
  line1?: string | undefined;
  /** The rest of the street address: a building, a suite, a floor. */
  line2?: string | undefined;
  /** The postal or ZIP code. */
  postalCode?: string | undefined;
  /** State, province or region. */
  state?: string | undefined;
}

/** Converts `Address` values from (`parse`) and to (`serialize`) their JSON form. */
export const AddressSerializer = {
  parse(json: any, path = "$"): Address {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "city",
        "country",
        "line1",
        "line2",
        "postal_code",
        "state",
      ]),
      city: json["city"] != null ? decodeString(json["city"], path, "city") : undefined,
      country:
        json["country"] != null
          ? CountryCodeSerializer.parse(json["country"], decodePath(path, "country"))
          : undefined,
      line1:
        json["line1"] != null ? decodeString(json["line1"], path, "line1") : undefined,
      line2:
        json["line2"] != null ? decodeString(json["line2"], path, "line2") : undefined,
      postalCode:
        json["postal_code"] != null
          ? decodeString(json["postal_code"], path, "postal_code")
          : undefined,
      state:
        json["state"] != null ? decodeString(json["state"], path, "state") : undefined,
    };
  },

  serialize(value: Address): any {
    return {
      ...extraProperties(value, [
        "city",
        "country",
        "line1",
        "line2",
        "postalCode",
        "state",
      ]),
      city: value.city,
      country:
        value.country != null
          ? CountryCodeSerializer.serialize(value.country)
          : undefined,
      line1: value.line1,
      line2: value.line2,
      postal_code: value.postalCode,
      state: value.state,
    };
  },
};
