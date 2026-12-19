/*
 * UAF-utvidelse for StarUML 8+.
 *
 * Kjøremiljø: QuickJS i StarUML 8. Ingen modulinnlasting, DOM, timere eller fil-I/O.
 * All kode ligger i denne filen. Bruk bare lokale variabler (felles global kontekst).
 */

// <uaf-mapping:start>
// GENERERT av tools/bygg.mjs fra mapping/uaf-mapping.json. Ikke rediger for hånd.
const UAF_MAPPING = {
  "$comment": "Eneste kilde for UAF-begrep -> UML-realisering. Se mapping/README.md. Kjør `node tools/bygg.mjs` etter endring.",
  "version": "0.0.1",
  "profile": {
    "name": "UAF",
    "uafVersion": ""
  },
  "domains": [],
  "elements": [],
  "relationships": [],
  "views": []
}
// <uaf-mapping:end>

function handleAbout() {
  app.toast.info("UAF extension loaded (mapping " + UAF_MAPPING.version + "). Content comes later.")
}

function init() {
  app.commands.register("uaf:about", handleAbout, "UAF: About")
}

exports.init = init
