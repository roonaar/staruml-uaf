# staruml-uaf

Unified Architecture Framework (UAF) profile for StarUML 8+: stereotypes, tags, toolbox and diagrams for the Strategic, Operational and Resources domains.

**Status:** skeleton only. No UAF content yet.

Requires **StarUML 8.0.0 or later**. StarUML 8 cannot define new element classes, so UAF is realised as a UML profile (stereotypes and tags on existing UML classes), driven by a single mapping table.

## Install (local)

Copy this folder to the StarUML extensions folder, named `roonaar.staruml-uaf`, and restart StarUML:

- Windows: `%APPDATA%\StarUML\extensions\user\roonaar.staruml-uaf`
- macOS: `~/Library/Application Support/StarUML/extensions/user/roonaar.staruml-uaf`
- Linux: `~/.config/StarUML/extensions/user/roonaar.staruml-uaf`

Check: **Tools > UAF > About UAF Extension** shows a message.

## Layout

```
staruml-uaf/
├─ main.js              entry point (all code; StarUML 8 has no require())
├─ package.json         extension manifest (engines.staruml >= 8.0.0)
├─ menus/               menu JSON (Tools > UAF)
├─ keymaps/             keyboard shortcuts (empty)
├─ toolbox/             toolbox groups per diagram type (empty, later generated from the mapping)
├─ preferences/         preferences schema (empty)
├─ quickedits/          quick edits (empty)
├─ mapping/             uaf-mapping.json: the single source for UAF concept -> UML realisation
├─ tools/               developer scripts (Node), not loaded by StarUML
│  ├─ bygg.mjs          embeds mapping/uaf-mapping.json into main.js
│  └─ sjekk.sh          static check before testing in StarUML
└─ test/fixtures/       test models (.mdj)
```

## Development

1. Edit `mapping/uaf-mapping.json` (never the generated block in `main.js`).
2. Run `node tools/bygg.mjs`.
3. Run `bash tools/sjekk.sh` (Node + bash; Git Bash on Windows).
4. Copy to the extensions folder and restart StarUML (there is no reload in StarUML 8).

## License

MIT
