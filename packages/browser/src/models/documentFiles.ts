// this file is @generated
import { extraProperties } from "../json.js";
import { decodeBoolean, decodeObject } from "../decode.js";
/** The files of an issued document. */
export interface DocumentFiles {
  /** The PDF is ready: `GET …/pdf`. Generated after the document is issued, so not at once. */
  pdf: boolean;
  /** The structured e-invoice (EN 16931 XML) is ready: `GET …/xml`. */
  xml: boolean;
}

/** Converts `DocumentFiles` values from (`parse`) and to (`serialize`) their JSON form. */
export const DocumentFilesSerializer = {
  parse(json: any, path = "$"): DocumentFiles {
    decodeObject(json, path);
    return {
      ...extraProperties(json, ["pdf", "xml"]),
      pdf: decodeBoolean(json["pdf"], path, "pdf"),
      xml: decodeBoolean(json["xml"], path, "xml"),
    };
  },

  serialize(value: DocumentFiles): any {
    return {
      ...extraProperties(value, ["pdf", "xml"]),
      pdf: value.pdf,
      xml: value.xml,
    };
  },
};
