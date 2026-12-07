# Dicts Command Family Roadmap

**Goal** — implement the `dicts` family of STscript slash commands (`/dict-*`) in `src/core/cmds/dicts/`, following the file-naming and registration schema of `src/core/cmds/lists/`. The command surface is derived from the JavaScript `Object` class API (22 static + 6 prototype methods + 2 non-method members); every member is either mapped to a command or explicitly ruled out of scope below.

Status: phases 0–5 complete (scaffold, wiring, the closure-driven Array-adapted commands, and the enum, predi, mut, and trans families landed; `getUnstableContext` dependency resolved by declaring `third-party/STLibs-Unstable-Context` in `manifest.json`).

## Conventions (inherited from `lists/`)

- Command names: `/dict-<verb>`, kebab-case; multi-word verbs stay camelCase after the family prefix (`list-findIndex`, `list-toReversed` → `dict-fromEntries`, `dict-groupBy`, `dict-isDict`).
- File pairs: `X-cmds.js` (registration only) / `X-handlers.js` (implementation only), kebab-case filenames.
- `index.js`: default-exported async registrar invoking each family registrar (mirror `lists/index.js`).
- The family is wired into `src/core/cmds/index.js` next to `listCMDs`.
- `-cmds.js` files destructure `SlashCommand`, `SlashCommandParser`, `SlashCommandNamedArgument`, `SlashCommandArgument`, `ARGUMENT_TYPE`, `t` from `SillyTavern.getContext()` at module top level, then register via `SlashCommandParser.addCommandObject(SlashCommand.fromProps({ ... }))` with `callback` pointing at a handler.
- Dict arguments use `typeList: [ ARGUMENT_TYPE.DICTIONARY, 'variable shorthand' ]` (`ARGUMENT_TYPE.DICTIONARY` = `'dictionary'` in ST core, `SlashCommandArgument.js`).
- `-handlers.js` files resolve input with `STParse.parse` (literal → value) and `STParse.varParse(val, args._scope)` (variable shorthand → value); validate with `STPALib.STAssert.isObject` — its AJV `type: 'object'` schema rejects arrays, which is exactly the dict-vs-list discrimination needed.
- Mutation commands obtain a getter/setter pair via `STParse.mutParse(varName, args._scope)`, mutate, and write back with `set(...)` (see `lists/mut-handlers.js`).
- No `try/catch` anywhere. Throw `TypeError` with `extTagger('...')` messages (`[Coll-Utils] ` prefix).
- Handlers are `async` and return `Promise<string>` (`JSON.stringify(...)` for dict output).
- JSDoc per `eslint.config.js`: `@file` header, `@see` cross-links between the `-cmds`/`-handlers` pair, `@param` / `@returns {Promise<string>}` / `@throws {TypeError}` tags in order with blank lines between tags.
- Pattern source of truth is the live `lists/` code. Note: `AGENTS.md`'s claim that all `helpString` fields are empty is stale — current files (e.g. `enum-cmds.js`) populate `helpString` via `t` template literals and set `returns`.

## Object API → command mapping

### In scope — direct mappings (9 members → 7 commands)

| Object member | Command | Family | Files |
|---|---|---|---|
| `Object.keys`, `Object.getOwnPropertyNames` | `/dict-keys` | enum | `enum-cmds.js` / `enum-handlers.js` |
| `Object.values` | `/dict-values` | enum | `enum-cmds.js` / `enum-handlers.js` |
| `Object.entries` | `/dict-entries` | enum | `enum-cmds.js` / `enum-handlers.js` |
| `Object.hasOwn`, `Object.prototype.hasOwnProperty` | `/dict-has` | predi | `predi-cmds.js` / `predi-handlers.js` |
| `Object.assign` | `/dict-assign` | mut | `mut-cmds.js` / `mut-handlers.js` |
| `Object.fromEntries` | `/dict-fromEntries` | trans | `trans-cmds.js` / `trans-handlers.js` |
| `Object.groupBy` | `/dict-groupBy` | trans | `trans-cmds.js` / `trans-handlers.js` |

`getOwnPropertyNames` folds into `/dict-keys`: a dict parsed from a variable is a fresh plain object, so own string keys === `Object.keys`; symbol keys never survive ST variable storage, so there is no observable difference.

### In scope — parity additions (no Object source; needed for family completeness)

| Command | Family | Rationale |
|---|---|---|
| `/dict-isDict` | predi | mirrors `list-isList`; type-check predicate |
| `/dict-set` | mut | single-key write; the dict equivalent of `list-push`/`list-pop`'s mutation role |
| `/dict-delete` | mut | key removal; no Object counterpart |
| `/dict-clear` | mut | empty a dict in place; no Object counterpart |

### Optional — closure-driven (mirror `list-filter` / `list-at` / `list-forEach`)

| Command | Family | Files | Notes |
|---|---|---|---|
| `/dict-filter` | filter | `filter-cmds.js` / `filter-handlers.js` | Drives ST core closure objects via `getUnstableContext.category('$SlashCommand/Closures')`; that extension is **not** declared in `manifest.json` — resolve that dependency before building |
| `/dict-get` | search | `search-cmds.js` / `search-handlers.js` | Key access mirroring `list-at`; low priority since `@var.key` shorthand already covers most cases |
| `/dict-forEach` | enum | `enum-cmds.js` / `enum-handlers.js` | Mirrors `list-forEach`; closure-driven, same unstable-context caveat as filter |

### Out of scope (19 members, with rationale)

| Group | Members | Rationale |
|---|---|---|
| Prototype chain | `create`, `getPrototypeOf`, `setPrototypeOf`, `isPrototypeOf` | Dicts are plain JSON data with no inheritance; there is no prototype chain to manipulate |
| Descriptors / reflection | `defineProperty`, `defineProperties`, `getOwnPropertyDescriptor`, `getOwnPropertyDescriptors`, `propertyIsEnumerable` | Property-descriptor mechanics are not data semantics; ST variables store serialized JSON |
| Symbol keys | `getOwnPropertySymbols` | Symbols do not survive JSON variable storage |
| Immutability | `freeze`, `seal`, `isFrozen`, `isSealed`, `isExtensible` | ST variables are always writable; freeze flags are meaningless across serialization |
| Generic equality | `Object.is` | Value equality is not dict-specific — belongs to an assert/compare family, if ever |
| Stringification | `toLocaleString`, `toString`, `valueOf` | STscript handles output formatting (`/format`, JSON return values) |
| Non-methods | `constructor`, `__proto__` | Properties/accessors, not methods; `__proto__` is covered by the prototype-chain exclusion |

### Relationship to the `Map` class

The `Map` API is isomorphic to this family's planned commands — every `Map` method already maps to an existing `/dict-*` command, so **no new commands are derived from `Map`**:

| Map member | Existing roadmap command |
|---|---|
| `get` / `set` / `has` / `delete` / `clear` | `/dict-get` (optional) / `/dict-set` / `/dict-has` / `/dict-delete` / `/dict-clear` |
| `keys` / `values` / `entries` / `forEach` | `/dict-keys` / `/dict-values` / `/dict-entries` / `/dict-forEach` (optional) |
| `Map.groupBy` | `/dict-groupBy` (via `Object.groupBy`) |
| `Symbol.iterator` | not a command — STscript piping / iteration covers it |
| `size` (property) | **the only gap** — see below |

Two conclusions:

1. **`size` is the only method-level gap.** A `/dict-size` (entry-count) command is conceivable but low-value: it is derivable from `/dict-keys` (count the result), and `lists/` has no standalone count command precedent — the lists family exposes length only via the `getLength` flag on `/list-push` / `/list-pop`. Recommendation: defer; do not add to a core phase unless a matching `/list-length` is also wanted.
2. **Dicts are plain objects, not `Map` instances.** This family is built on `Object.*` because ST variables are JSON-serialized — a `Map` does not survive serialization (`JSON.stringify(new Map(...))` → `{}`) and STscript literals are JSON (no `Map` syntax). Edge case for awareness: `STAssert.isObject` (AJV `type: 'object'`) *accepts* a `Map` instance, but `Object.keys(map)` returns `[]`, so the enum commands would silently yield empty. A `Map` cannot reach a handler through normal STscript, so no runtime guard is added (repo policy: no defensive code for impossible states) — documented here only to explain the `Object.*`-vs-`Map.*` boundary.

## Array methods adapted to dicts (feasibility)

**Verdict: feasible and cheap, but bounded** — and every viable candidate is closure-driven, so all are gated behind the same unresolved `getUnstableContext` dependency as phase 6's `/dict-filter` (every closure-driven `lists/` command pulls `getUnstableContext.category('$SlashCommand/Closures')` at module top level).

**The input adjustment is clean:** a dict's **key** can stand in for an Array's numeric `index`, so the closure signature maps 1:1 — `(value, key, dict)` ↔ Array's `(item, index, list)`. Implementation: parse the dict → `STAssert.isObject` → derive the iteration domain via `Object.values(dict)` (recommended default; `Object.entries(dict)` if key-preserving pairs are wanted) → reuse the `lists/` Array algorithms. No new files: these extend the already-planned `predi-cmds.js`, `search-cmds.js`, `trans-cmds.js`, `filter-cmds.js`; they constitute phase 1 below but remain gated on that dependency.

**Recommended (boolean/element output — no shape problem):**

| Command | Derived from (over `Object.values`) | Output | Notes |
|---|---|---|---|
| `/dict-every` | `Array.every` | boolean | mirrors `list-every` |
| `/dict-some` | `Array.some` | boolean | mirrors `list-some` |
| `/dict-includes` | `Array.includes` | boolean | value membership; key membership is `/dict-has` |
| `/dict-find` | `Array.find` | found value, or undefined | mirrors `list-find` |

**Optional convenience (output follows the "same as Array" rule):**

| Command | Derived from | Output | Notes |
|---|---|---|---|
| `/dict-map` | `Array.map` | **array** of results | does not round-trip to a dict; redundant with `/dict-values \| /list-map` piping |
| `/dict-filter` | `Array.filter` | **array** of survivors | already in the optional tier above; values-based framing |
| `/dict-reduce` | `Array.reduce` | accumulator | redundant with `/dict-values \| /list-reduce` piping |

**Rejected — positional/ordered semantics are meaningless on keyed dicts:** `push`, `pop`, `unshift`, `shift`, `splice`, `reverse`, `toReversed`, `copyWithin`, `fill`, `with`, `toSpliced`, `slice`, `indexOf`, `findIndex`, `at` (by index), `flat`, `flatMap`. Dict mutation is `/dict-set` / `/dict-delete` / `/dict-clear`.

**Rejected — redundant:** `concat` (merge → `/dict-assign`); key-based `includes` (→ `/dict-has`).

**Output-shape caveat:** per the "output stays the same as the Array version" rule, `/dict-map` / `/dict-filter` return arrays (mapped results / surviving values), not dicts — they cannot be piped back into dict commands without a conversion step. The boolean/element outputs (`every`, `some`, `includes`, `find`, `reduce`) have no such issue.

## File layout

```
src/core/cmds/dicts/
  index.js            # registrar — invokes each family (phase 0)
  roadmap.md          # this file
  enum-cmds.js        # phase 2 — /dict-keys, /dict-values, /dict-entries
  enum-handlers.js
  predi-cmds.js       # phase 3 — /dict-has, /dict-isDict
  predi-handlers.js
  mut-cmds.js         # phase 4 — /dict-assign, /dict-set, /dict-delete, /dict-clear
  mut-handlers.js
  trans-cmds.js       # phase 5 — /dict-fromEntries, /dict-groupBy
  trans-handlers.js
  filter-cmds.js      # phase 6 (optional) — /dict-filter
  filter-handlers.js
  search-cmds.js      # phase 6 (optional) — /dict-get
  search-handlers.js
```

`.gitkeep` is removed once the first real file lands.

Note: the phase comments above name each file's non-closure commands; phase 1's closure-driven commands also extend `predi-cmds.js`, `search-cmds.js`, `trans-cmds.js`, and `filter-cmds.js`.

## Phases

### Phase 0 — scaffold and wiring

- [x] Create `dicts/index.js` (default-exported async registrar, mirroring `lists/index.js`)
- [x] Wire into `src/core/cmds/index.js`: `import dictCMDs from './dicts/index.js';` + `dictCMDs( );`
- [x] Remove `.gitkeep`

Acceptance: `npm run lint` and `npm run build` pass; ST loads the extension with no `[Coll-Utils]` console errors; no commands registered yet.

### Phase 1 — Array methods adapted to dicts (closure-driven)

- Commands (recommended): `/dict-every`, `/dict-some`, `/dict-includes` (value membership), `/dict-find` ← `Array.every` / `some` / `includes` / `find` over `Object.values(dict)`.
- Commands (optional convenience): `/dict-map`, `/dict-reduce` ← `Array.map` / `reduce` over values. (`/dict-filter` overlaps phase 6 — not duplicated here.)
- Files: `predi-cmds.js` / `predi-handlers.js`, `search-cmds.js` / `search-handlers.js`, `trans-cmds.js` / `trans-handlers.js` — no new files.
- Handler shape: parse dict → `STAssert.isObject` → `Object.values(dict)` (or `Object.entries`) → reuse the `lists/` Array algorithms; the closure receives `(value, key, dict)`.
- **Blocked on:** resolving the undeclared `getUnstableContext` dependency (same blocker as phase 6) — every one of these commands takes a closure.
- Full mapping, rejection list, and output-shape caveat: see "Array methods adapted to dicts (feasibility)" above.

Acceptance: `every` / `some` / `includes` return a boolean string; `find` returns the matched value or undefined; `map` / `reduce` follow the "same as Array" output rule; all gated on `getUnstableContext` resolution.

### Phase 2 — enum family (read-only)

- Commands: `/dict-keys`, `/dict-values`, `/dict-entries` ← `Object.keys`/`getOwnPropertyNames`, `Object.values`, `Object.entries`
- Files: `enum-cmds.js`, `enum-handlers.js`
- Handler shape: `STPALib.STAssert.isString(val, ...)` closure guard → `STParse.varParse` → `STAssert.isObject` → `JSON.stringify(...)`

Acceptance: each command round-trips a literal JSON dict and a variable shorthand; arrays and closures are rejected with a tagged `TypeError`; output is a JSON string.

### Phase 3 — predi family

- Commands: `/dict-has`, `/dict-isDict` ← `Object.hasOwn`/`hasOwnProperty`, parity
- Files: `predi-cmds.js`, `predi-handlers.js`

Acceptance: `has` returns a boolean string for present/absent keys; `isDict` returns false for arrays (AJV `type: 'object'` semantics) and rejects closures.

### Phase 4 — mut family

- Commands: `/dict-assign`, `/dict-set`, `/dict-delete`, `/dict-clear` ← `Object.assign`, parity
- Files: `mut-cmds.js`, `mut-handlers.js`
- Mutation pattern: `STParse.mutParse(varName, args._scope)` → mutate → `set(...)` write-back

Acceptance: mutations persist to the ST variable and are visible to subsequent reads; non-variable inputs are rejected.

### Phase 5 — trans family (pure, no variable writes)

- Commands: `/dict-fromEntries`, `/dict-groupBy` ← `Object.fromEntries`, `Object.groupBy`
- Files: `trans-cmds.js`, `trans-handlers.js`

Acceptance: pure transforms return a fresh JSON dict; malformed pair/group input is rejected.

### Phase 6 — optional: filter / search / forEach

- Blocked on: resolving the undeclared `getUnstableContext` dependency (see `AGENTS.md` gotcha). Only build after that decision.
- Commands: `/dict-filter`, `/dict-get`, `/dict-forEach`.

## Verification gates (every phase)

- `npm run lint` — clean.
- `npm run build` — succeeds; `dist/main.bundled.js` rebuilt and committed (`dist/` is committed and a stale bundle is what loads at runtime).
- Runtime: exercise each new command in STscript against a live ST instance; watch the browser console (`[Coll-Utils]` prefix) and toastr notifications.
- When the family lands: update `AGENTS.md` (command table; drop the "only the lists family is implemented" note). It is already stale on `helpString`.