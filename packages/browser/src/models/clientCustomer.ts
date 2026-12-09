// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type CustomerKind, CustomerKindSerializer } from "./customerKind.js";
/** The customer the token was minted for. */
export interface ClientCustomer {
  /**
   * What the customer is billed in (ISO 4217); absent until its first subscription, invoice
   * or wallet credit.
   */
  currency?: string | undefined;
  /** The billing email. */
  email?: string | undefined;
  /** The merchant's own id of the customer. */
  externalId?: string | undefined;
  firstName?: string | undefined;
  /** The customer's id, `cus_…`. */
  id: string;
  lastName?: string | undefined;
  /** A company's name, or a person's full name. */
  name: string;
  type: CustomerKind;
}

/** Converts `ClientCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const ClientCustomerSerializer = {
  parse(json: any, path = "$"): ClientCustomer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "currency",
        "email",
        "external_id",
        "first_name",
        "id",
        "last_name",
        "name",
        "type",
      ]),
      currency:
        json["currency"] != null
          ? decodeString(json["currency"], path, "currency")
          : undefined,
      email:
        json["email"] != null ? decodeString(json["email"], path, "email") : undefined,
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      firstName:
        json["first_name"] != null
          ? decodeString(json["first_name"], path, "first_name")
          : undefined,
      id: decodeString(json["id"], path, "id"),
      lastName:
        json["last_name"] != null
          ? decodeString(json["last_name"], path, "last_name")
          : undefined,
      name: decodeString(json["name"], path, "name"),
      type: CustomerKindSerializer.parse(json["type"], decodePath(path, "type")),
    };
  },

  serialize(value: ClientCustomer): any {
    return {
      ...extraProperties(value, [
        "currency",
        "email",
        "externalId",
        "firstName",
        "id",
        "lastName",
        "name",
        "type",
      ]),
      currency: value.currency,
      email: value.email,
      external_id: value.externalId,
      first_name: value.firstName,
      id: value.id,
      last_name: value.lastName,
      name: value.name,
      type: CustomerKindSerializer.serialize(value.type),
    };
  },
};
