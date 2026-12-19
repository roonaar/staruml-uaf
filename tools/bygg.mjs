// Utviklerverktøy (Node), kjøres ikke i StarUML.
// Legger mapping/uaf-mapping.json inn i main.js mellom markørene.
// Bruk: node tools/bygg.mjs          (skriver main.js)
//       node tools/bygg.mjs --sjekk  (feiler hvis main.js ikke er i takt)
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const rot = join(dirname(fileURLToPath(import.meta.url)), "..")
const mappingFil = join(rot, "mapping", "uaf-mapping.json")
const mainFil = join(rot, "main.js")
const START = "// <uaf-mapping:start>"
const SLUTT = "// <uaf-mapping:end>"

const mapping = JSON.parse(readFileSync(mappingFil, "utf8"))
const blokk = [
  START,
  "// GENERERT av tools/bygg.mjs fra mapping/uaf-mapping.json. Ikke rediger for hånd.",
  "const UAF_MAPPING = " + JSON.stringify(mapping, null, 2),
  SLUTT
].join("\n")

const main = readFileSync(mainFil, "utf8")
const a = main.indexOf(START)
const b = main.indexOf(SLUTT)
if (a < 0 || b < a) {
  console.error("FEIL: fant ikke markørene i main.js")
  process.exit(1)
}
const ny = main.slice(0, a) + blokk + main.slice(b + SLUTT.length)

if (process.argv.includes("--sjekk")) {
  if (ny !== main) {
    console.error("FEIL: main.js er ikke i takt med mapping/uaf-mapping.json. Kjør node tools/bygg.mjs")
    process.exit(1)
  }
  console.log("Mapping i main.js er i takt")
} else {
  writeFileSync(mainFil, ny)
  console.log("main.js oppdatert fra mapping/uaf-mapping.json")
}
