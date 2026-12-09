// this file is @generated
import { extraProperties } from "../json.js";
import { decodeInteger, decodeObject, decodePath, decodeString } from "../decode.js";
import { type AddOnRef, AddOnRefSerializer } from "./addOnRef.js";
/** An add-on the subscription holds. */
export interface SubscribedAddOn {
  /** The add-on held. */
  addOn: AddOnRef;
  /** Its name on invoices. */
  name: string;
  /** Instances held, a whole number: the one count v2 reads as an integer. */
  quantity: number;
}

/** Converts `SubscribedAddOn` values from (`parse`) and to (`serialize`) their JSON form. */
export const SubscribedAddOnSerializer = {
  parse(json: any, path = "$"): SubscribedAddOn {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["add_on", "name", "quantity"]),
      addOn: AddOnRefSerializer.parse(json["add_on"], decodePath(path, "add_on")),
      name: decodeString(json["name"], path, "name"),
      quantity: decodeInteger(json["quantity"], path, "quantity"),
    };
  },

  serialize(value: SubscribedAddOn): any {
    return {
      ...extraProperties(value, ["addOn", "name", "quantity"]),
      add_on: AddOnRefSerializer.serialize(value.addOn),
      name: value.name,
      quantity: value.quantity,
    };
  },
};
