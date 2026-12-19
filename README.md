# staruml-uaf

Unified Architecture Framework (UAF) profile for StarUML 8+: stereotypes, tags, toolbox and diagrams for the Strategic, Operational and Resources domains.

**Status:** skeleton only. No UAF content yet.

Requires **StarUML 8.0.0 or later**.

## Install (local)

Copy this folder to the StarUML extensions folder, named `roonaar.staruml-uaf`, and restart StarUML:

- Windows: `%APPDATA%\StarUML\extensions\user\roonaar.staruml-uaf`
- macOS: `~/Library/Application Support/StarUML/extensions/user/roonaar.staruml-uaf`
- Linux: `~/.config/StarUML/extensions/user/roonaar.staruml-uaf`

Check: **Tools > UAF > About UAF Extension** shows a message.

## Layout

```
staruml-uaf/
├─ menus/          menu JSON (Tools > UAF)
├─ keymaps/        keyboard shortcuts (empty)
├─ toolbox/        toolbox groups (empty)
├─ preferences/    preferences schema (empty)
├─ quickedits/     quick edits (empty)
├─ metamodel.json  metamodel extensions (empty)
├─ main.js         entry point
└─ package.json    extension manifest
```

## License

MIT
