// this file is @generated
import { extraProperties } from "../json.js";
import { decodeList, decodeObject, decodePath } from "../decode.js";
import { type Wallet, WalletSerializer } from "./wallet.js";
/** Every wallet of the customer, one per currency or credit unit: a list never paged. */
export interface WalletList {
  /** The wallets, the customer's own currency first. */
  data: Wallet[];
}

/** Converts `WalletList` values from (`parse`) and to (`serialize`) their JSON form. */
export const WalletListSerializer = {
  parse(json: any, path = "$"): WalletList {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["data"]),
      data: decodeList(json["data"], path, "data", (item: any, p: string, i: number) =>
        WalletSerializer.parse(item, decodePath(p, i))
      ),
    };
  },

  serialize(value: WalletList): any {
    return {
      ...extraProperties(value, ["data"]),
      data: value.data.map((item: any) => WalletSerializer.serialize(item)),
    };
  },
};
