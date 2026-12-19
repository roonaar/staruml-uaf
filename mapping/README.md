# UAF-mappingtabellen

`uaf-mapping.json` er den eneste kilden til hvordan UAF-begrep realiseres som UML i StarUML 8.
StarUML 8 kan ikke definere nye elementklasser, så UAF lages som en UML-profil:
stereotyper og tagger på eksisterende UML-klasser.

All annen kode (profilinstallasjon, verktøykasse, elementkommandoer, validering) skal slå opp i tabellen,
aldri ha egne kopier av begrepene.

## Hvordan tabellen kommer inn i utvidelsen

StarUML 8 har verken `require()` eller fillesing, så `main.js` kan ikke lese denne filen.
`node tools/bygg.mjs` legger derfor tabellen inn i `main.js` mellom markørene
`// <uaf-mapping:start>` og `// <uaf-mapping:end>`. Den blokken skal aldri redigeres for hånd.
`tools/sjekk.sh` feiler hvis blokken ikke er i takt med JSON-filen.

## Seksjoner (innholdet fylles senere)

| Seksjon | Innhold |
|---|---|
| `profile` | Navn på UML-profilen og hvilken UAF-versjon tabellen følger. |
| `domains` | UAF-domenene som er med (først Strategic, Operational, Resources). |
| `elements` | Ett innslag per UAF-elementtype: UML-basisklasse, stereotype, tagger, ikonskript. |
| `relationships` | Ett innslag per UAF-relasjonstype: UML-relasjonsklasse, stereotype, lovlige ende-typer. |
| `views` | Ett innslag per UAF-visning: UML-diagramtype og hvilke elementer verktøykassen skal vise. |

Feltene i hvert innslag bestemmes når innholdet lages.
