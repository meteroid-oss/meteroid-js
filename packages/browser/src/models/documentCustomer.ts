// this file is @generated
import { extraProperties } from "../json.js";
import { decodeObject, decodePath, decodeString } from "../decode.js";
import { type Address, AddressSerializer } from "./address.js";
import { type CustomerId, CustomerIdSerializer } from "./customerId.js";
/**
 * The customer a document is addressed to, as printed: as issued, or the live customer on a
 * draft. The customer itself is the document's `customer`.
 */
export interface DocumentCustomer {
  /** As the customer's own reads. */
  billingAddress?: Address | undefined;
  /** The billing email. */
  email?: string | undefined;
  /** The integrator's own id of the customer, which requests may name it by. */
  externalId?: string | undefined;
  /** The customer's id. */
  id: CustomerId;
  /** A company's name, or a person's full name. */
  name: string;
  /** The VAT number printed. */
  vatNumber?: string | undefined;
}

/** Converts `DocumentCustomer` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentCustomerSerializer = {
  parse(json: any, path = "$"): DocumentCustomer {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "billing_address",
        "email",
        "external_id",
        "id",
        "name",
        "vat_number",
      ]),
      billingAddress:
        json["billing_address"] != null
          ? AddressSerializer.parse(
              json["billing_address"],
              decodePath(path, "billing_address")
            )
          : undefined,
      email:
        json["email"] != null ? decodeString(json["email"], path, "email") : undefined,
      externalId:
        json["external_id"] != null
          ? decodeString(json["external_id"], path, "external_id")
          : undefined,
      id: CustomerIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      vatNumber:
        json["vat_number"] != null
          ? decodeString(json["vat_number"], path, "vat_number")
          : undefined,
    };
  },

  serialize(value: DocumentCustomer): any {
    return {
      ...extraProperties(value, [
        "billingAddress",
        "email",
        "externalId",
        "id",
        "name",
        "vatNumber",
      ]),
      billing_address:
        value.billingAddress != null
          ? AddressSerializer.serialize(value.billingAddress)
          : undefined,
      email: value.email,
      external_id: value.externalId,
      id: CustomerIdSerializer.serialize(value.id),
      name: value.name,
      vat_number: value.vatNumber,
    };
  },
};
