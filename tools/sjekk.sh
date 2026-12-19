#!/usr/bin/env bash
# Statisk sjekk av utvidelsen (fra skillen staruml-utvidelse-test-og-publisering),
# pluss sjekk av at mappingtabellen i main.js er i takt.
# Kjøres fra repoets rot: bash tools/sjekk.sh  (Node + bash; Git Bash på Windows)
cd "$(dirname "$0")/.." || exit 1
fail=0
for f in package.json metamodel.json mapping/*.json menus/*.json keymaps/*.json toolbox/*.json preferences/*.json quickedits/*.json; do
  [ -f "$f" ] || continue
  node -e "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'))" "$f" || { echo "FEIL: ugyldig JSON i $f"; fail=1; }
done
node --check main.js || fail=1
for f in elements.js rules.js stylesheets; do [ -e "$f" ] && { echo "FEIL: $f støttes ikke i StarUML 8"; fail=1; }; done
if grep -nE '\brequire\s*\(|\bwindow\.|\bdocument\.|\$\(|setTimeout|setInterval|showOpenDialog|showSaveDialog|panelManager|updateStates|preferences\.register|app\.on\(' main.js; then echo "FEIL: API som ikke finnes i StarUML 8"; fail=1; fi
node -e "const p=JSON.parse(require('fs').readFileSync('package.json','utf8'));const r=(p.engines&&p.engines.staruml)||'';const e=[];if(!/^[a-z0-9][a-z0-9._-]*$/.test(p.name||''))e.push('ugyldig name');if(!/^\d+\.\d+\.\d+/.test(p.version||''))e.push('version må være semver');if(!/^\s*(>=|\^|~)?\s*([89]|\d{2,})\./.test(r))e.push('engines.staruml må starte på 8.0.0 eller nyere');if(e.length){console.log('FEIL: '+e.join(', '));process.exit(1)}console.log('package.json OK')" || fail=1
cmds=$(grep -ohE '"command"\s*:\s*"[^"]+"' menus/*.json toolbox/*.json 2>/dev/null | sed -E 's/.*"([^"]+)"$/\1/'; grep -ohE ':\s*"[a-z0-9._-]+:[^"]+"' keymaps/*.json 2>/dev/null | sed -E 's/.*"([^"]+)"$/\1/')
for c in $(echo "$cmds" | sort -u); do grep -q "register(\s*['\"]$c['\"]" main.js || { echo "FEIL: kommandoen $c er ikke registrert i main.js"; fail=1; }; done
node tools/bygg.mjs --sjekk || fail=1
[ $fail = 0 ] && echo "Statisk sjekk OK" || { echo "Statisk sjekk FEILET"; exit 1; }
