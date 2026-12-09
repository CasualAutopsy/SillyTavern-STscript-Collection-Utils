# Repository Guidelines

## Project Overview

**STscript Collection Utils** — a SillyTavern third-party extension that registers STscript slash commands (`/list-*`, `/dict-*`, `/coll-*`). Pure command provider: no UI, no settings panel, no persistence — all state lives in SillyTavern's variable system.

- npm name `sillytavern-stscript-collection-utils`; local dir `SillyTavern-Collection-Tools`; upstream `CasualAutopsy/SillyTavern-STscript-Collection-Utils`.
- v0.1.0, AGPL-3.0-only (`LICENSE.txt`), private, ESM (`"type": "module"`). Default branch `dev` (`main` also exists; `origin/HEAD → origin/dev`).
- Runtime dependencies, both declared in `manifest.json`: sibling extensions `third-party/STLibs-Parse-and-Assert` (global `STPALib`) and `third-party/STLibs-Unstable-Context` (global `getUnstableContext`). The repo **must** live inside SillyTavern's `public/scripts/extensions/third-party/` tree — `jsconfig.json` and `global.d.ts` resolve `../../../../` (the SillyTavern root) and the sibling lib; moving it breaks type-checking and the runtime dependency.

## Architecture & Data Flow

Not a UI extension — a STscript command provider loaded into SillyTavern's browser environment.

1. SillyTavern loads `dist/main.bundled.js` (per `manifest.json`, `loading_order: 100`).
2. Registration chain — `src/main.js` calls `collUtils( )` at module top level (it is **not** async and the call is fire-and-forget); `src/core/index.js` default-exports an `async ( )` that calls `slashCMDs( )` (also unawaited); then `src/core/cmds/index.js` → the three family registrars `src/core/cmds/{colls,dicts,lists}/index.js` → the `*-cmds.js` registrars. Despite the `async` wrappers, every registrar body is synchronous, so all 47 commands register in a deterministic order once the module graph finishes evaluating. Nothing is awaited, so a throw inside any registrar becomes an unhandled rejection, not a load failure.
3. **Top-level await gates the whole graph.** `src/utils/closures.js` and the three dicts closure-handler files (`dicts/{predi,search,trans}-handlers.js`) each do `await getUnstableContext.category('$SlashCommand/Closures')` at module top level. These are async modules, so `src/main.js`'s body (and thus all registration) runs only after that category resolves — registration always happens after `$SlashCommand/Closures` is available.
4. Each `*-cmds.js` destructures `SlashCommand`, `SlashCommandParser`, `SlashCommandArgument`, `ARGUMENT_TYPE` from `SillyTavern.getContext()` **at module top level**, then registers via `SlashCommandParser.addCommandObject(SlashCommand.fromProps({ ... }))` with `callback` pointing at a handler. Exception: `colls/enum-cmds.js` omits `SlashCommandNamedArgument` (colls commands have no named args). `STPALib.EnumProviders` is destructured separately.
5. Handlers receive `(args, val | vals)` and:
    - Validate with `STPALib.STAssert.isString` / `isClosure` / `isArray` / `isObject` / `isStringArray` — **always fully qualified** (`STPALib.STAssert.*`; no handler destructures STAssert). All five throw `TypeError` with `extTagger`-prefixed messages (`[Coll-Utils] ` prefix). No `try/catch` anywhere in `src/`.
    - The universal first check is `isString(val, extTagger('The value can not be a closure.'))` — closures are objects, so "is not a closure" is asserted by rejecting non-strings. Closure slots get the paired `isClosure` check.
    - Resolve arguments via `STParse` (destructured per-file as `const { STParse } = STPALib;`): `STParse.parse` (literal → value), `STParse.varParse(str, args._scope)` (variable shorthand → value), `STParse.toInteger` / `toNumber` / `toBoolean`.
    - Mutation commands obtain a getter/setter pair via `STParse.mutParse(varName, args._scope)`, mutate, write back with `set(...)`. **`mutParse` caveat:** a literal (non-shorthand) target falls through to a no-op setter — mutations are silently discarded. Dict mut handlers guard this with a local `SHORTHAND = /^[@.$][-_a-zA-Z]+$/` regex and throw if the target isn't a shorthand; **list mut handlers have no such guard**, so `/list-push "[1,2]" …` with a literal target mutates in memory and discards silently. The `set(...)` side JSON.stringifies objects, so `get()` round-trips through JSON.
    - Return a **string**: raw-string passthrough (`typeof x === 'string' ? x : JSON.stringify(x)`), containers via `JSON.stringify`, booleans via `.toString()`, single popped/shifted values via `String(...)` (objects become `'[object Object]'`). `find`/`findIndex`/`dict-find` return `''` when nothing matches; `indexOf`/`findIndex` return `'-1'`-style strings.
6. Closure commands drive ST core closure objects. **Two implementations coexist** — changes must touch both:
    - **lists handlers** (10 closure-driven: forEach, filter, find/findIndex, every/some, map/flatMap/reduce/reduceRight) import `scopeBreaker` and `closureArgHandler` from `src/utils/closures.js`, which owns the top-level `await getUnstableContext.category(...)`.
    - **dicts handlers** (6 closure-driven: find, every/some, map, reduce, groupBy) do their own top-level `await getUnstableContext.category(...)` and inline a hand-rolled copy of the padding with different default names: `value`/`key`/`dict` (find/every/some/map), `acc`/`value`/`key`/`dict` (reduce), `item`/`index`/`list` (groupBy). They construct `new SlashCommandBreakController( )` inline rather than calling `scopeBreaker( )`.
    - Per-iteration body is repeated verbatim in each closure handler: pad `closure.argumentList` with default-named `SlashCommandNamedArgumentAssignment`s, rebuild `providedArgumentList`, reset the break controller before each `await closure.execute()` (always carries `// eslint-disable-next-line no-await-in-loop`), then branch on `result.isAborted` / `result.isBreak`.
    - **Abort/break semantics are inconsistent across families:** predicate-style handlers (find/every/some) and forEach `return args._scope.pipe` on either `isAborted` or `isBreak`; collect-style handlers (filter/map/reduce/groupBy) return the **partial collection** on `isAborted` but the pipe on `isBreak`.

Implemented commands — **47 total** (colls 3, dicts 14, lists 30), every `X-cmds.js` paired with an `X-handlers.js` (most cross-link each other via `@see` in `@file` headers; `colls/enum-handlers.js` lacks the backlink):

|Dir|Commands|
|---|---|
|`colls/`|`coll-entries`, `coll-keys`, `coll-values` — each also registered under `list-*`/`dict-*` aliases|
|`dicts/`|`dict-find`; `dict-assign`, `dict-set`, `dict-delete`, `dict-clear`; `dict-every`, `dict-some`, `dict-includes`, `dict-has`, `dict-isDict`; `dict-map`, `dict-reduce`, `dict-fromEntries`, `dict-groupBy`|
|`lists/`|`list-forEach`; `list-filter`; `list-push`, `list-pop`, `list-unshift`, `list-shift`, `list-splice`, `list-copyWithin`, `list-fill`, `list-reverse`; `list-includes`, `list-isList`, `list-every`, `list-some`; `list-at`, `list-indexOf`, `list-find`, `list-findIndex`; `list-map`, `list-flat`, `list-flatMap`, `list-reduce`, `list-reduceRight`, `list-join`, `list-slice`, `list-toReversed`, `list-toSpliced`, `list-with`, `list-of`, `list-concat`|

Gotchas:

- **`dist/main.bundled.js` is committed and is what ST actually loads.** Forgetting `npm run build` after a `src/` change is the most likely silent failure — lint and build passing say nothing about whether the bundle matches `src/`.
- `coll-*` commands carry `list-*`/`dict-*` aliases, so grepping command names across families shows apparent duplicates (`list-entries` is an alias, not a separate registration in `lists/enum-cmds.js`).
- **Handler names collide across families.** `everyHandler`, `someHandler`, `findHandler`, `mapHandler`, `reduceHandler`, `includesHandler` exist in both `lists/` and `dicts/` (module-scoped, so fine) — grep-based navigation must disambiguate by directory.
- `list-isList`'s handler is `isArrayHandler` (deliberate mismatch); its own JSDoc is also stale, naming a nonexistent `/list-isArray`. Pattern: a handler param is named `scope` (not `args`) when only `args._scope` is used (e.g. `isArrayHandler`, `isDictHandler`, colls enum handlers).
- `copyWithinHandler` (`lists/mut-handlers.js`) throws a bare `Error` **without** `extTagger` — the single error-convention violation in `src/`. Its JSDoc claims `start` "defaults to the target index plus one" and the registration marks `start` optional, but the code throws when `start` is missing (and its `@throws` omits that Error).
- `list-at` throws `Index is out of bounds.` only for `index >= list.length`; negative indices wrap around (`Array.prototype.at` semantics).
- `dict-set`/`dict-delete` keys go through `STParse.parse`, so numeric-looking keys become numbers.
- `roadmap.md` was deleted from `dicts/` (staged); `src/core/cmds/dicts/index.js` still carries a dangling `@see {@link ./roadmap.md}` — clean it up if touching that file.
- `extLogger`/`extNotify` in `src/utils/logging.js` are exported but unused (the bundle even carries webpack's `unused harmony exports` marker); only `extTagger` is used.
- `webpack` is not a direct dependency (transitive peer of `webpack-cli`), yet `webpack.config.js` imports it directly.

## Key Directories

- `src/main.js` — entry; calls `collUtils( )` from core at top level.
- `src/core/` — registration chain (`index.js` → `cmds/index.js` → `cmds/{colls,dicts,lists}/index.js`).
- `src/core/cmds/colls/`, `src/core/cmds/dicts/`, `src/core/cmds/lists/` — the implemented features; strict `X-cmds.js` (registration) / `X-handlers.js` (implementation) pairing.
- `src/core/macros/{colls,dicts,lists}/` — empty `.gitkeep` placeholders; nothing in `src/` references them.
- `src/utils/` — `closures.js` (`scopeBreaker`, `closureArgHandler`), `help-strings.js` (`simpleHelp`, `complexHelp` — builds autocomplete HTML), `logging.js` (`extLogger` / `extNotify` / `extTagger`).
- `dist/main.bundled.js` — committed webpack bundle (~146 KiB, ~4.3k lines, **unminified**).

## Development Commands

```sh
npm ci                 # install (package-lock.json present; dev-only deps)
npm run build          # webpack --mode production → dist/main.bundled.js
npm run build:dev      # webpack --mode development
npm run build:watch    # development + watch
npm run lint           # eslint .
npm run lint:fix       # eslint . --fix
```

No test, format, or prepare scripts. After any `src/` change, rebuild (`npm run build`) and commit `dist/`.

## Code Conventions & Common Patterns

Formatting (ESLint-enforced, `eslint.config.js`). Error-level: `indent` (4, `SwitchCase: 1`, function-declaration parameters first), `quotes: single`, `semi: always`, `object-curly-spacing: always`, `eol-last`, `space-infix-ops`, `no-extra-semi`. Warn-level: `comma-dangle: always-multiline`, most stylistic and all JSDoc rules.

- `stylistic/list-style` with `empty: 'always'` → empty literals are spaced: `[ ]`, `{ }`, and empty call parens `( )` (`collUtils( )`, `getContext( )`, `execute( )`). Match this style.
- `prefer-const`, `no-var`; unused vars/args ignored only when named bare `_` (`varsIgnorePattern`/`argsIgnorePattern` are `^_+$` — `_foo` is NOT ignored).

JSDoc is required (`eslint-plugin-jsdoc`, `jsdoc/flat/recommended-mixed` — all warn-level):

- Every file starts with a `@file` overview comment.
- Description paragraph, one blank line, then tags in the enforced `jsdoc/sort-tags` sequence, one blank line between tags (`jsdoc/tag-lines`): `@file` → `@author` → `@license`/`@copyright` → `@module`/`@exports` → `@typedef` → `@prop` → `@async`/`@function`/`@method`/`@callback` → `@template` → `@param` → `@returns` → `@throws`.
- `@throws` required for every thrown error type; handlers document `@returns {Promise<string>}`.
- Types are imported via `@typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments}`-style tags (note: `filter-handlers.js` uses the `.js` extension; others don't).
- Handler doc first lines follow `` STscript CMD `/name` — <description>. ``
- `helpString` is populated via `src/utils/help-strings.js` (`simpleHelp`/`complexHelp`) in `colls/enum-cmds.js`, `lists/enum-cmds.js`, `lists/filter-cmds.js`; the other 42 commands use `helpString: ''`. Every command sets a `returns:` string.

Naming:

- kebab-case filenames; command families paired as `X-cmds.js` / `X-handlers.js`.
- snake_case local variables (`get_length`, `filtered_list`, `closure_break`, `start_index`); SCREAMING_CASE for regex constants (`SHORTHAND`); camelCase module-level enum providers (`shorthandListProv`).
- camelCase functions/handlers with `Handler` suffix (`atHandler`); index imports use the `CMD` suffix (`enumCMDs`, `dictCMDs`, `listCMDs`).
- STscript command names kebab-case with family prefix; multi-word verbs camelCase: `list-findIndex`, `dict-fromEntries`, `list-toSpliced`.

Error handling:

- No `try/catch`. Validate with `STPALib.STAssert.*` and throw `TypeError` with `extTagger('...')` messages; every message carries the `[Coll-Utils] ` prefix. Out-of-range / empty-reduce state errors throw plain `Error` (also tagged). Phrasing is not perfectly uniform ("unnamed arg" vs "unnamed argument"; three phrasings for the array check) — match the nearest existing handler rather than inventing one.

Async patterns:

- Handlers are `async` and return `Promise<string>`.
- Top-level `await getUnstableContext.category('$SlashCommand/Closures')` in `utils/closures.js` and the three dicts closure-handler files (see Architecture §3).
- `no-await-in-loop: warn` — sequential awaits inside closure loops carry an explicit `eslint-disable-next-line no-await-in-loop`.

Argument conventions:

- `splitUnnamedArgument: true` when the first unnamed arg is the target followed by extra values (`push`/`unshift`/`splice`/`toSpliced`/`concat`/`of`/`at`/`indexOf`/`dict-assign`); `false` for closure-takeover and single-value commands; some single-arg commands (`pop`/`shift`/`copyWithin`/`fill`/`reverse`) omit the key entirely.
- typeLists: list target = `[ARGUMENT_TYPE.LIST, 'variable shorthand']`; dict target = `[ARGUMENT_TYPE.DICTIONARY, 'variable shorthand']` (same pattern); extra values = `[STRING, NUMBER, BOOLEAN, LIST, DICTIONARY, 'variable shorthand']` (+ `acceptsMultiple: true` where variadic); closures = `[ARGUMENT_TYPE.CLOSURE]`.
- Shorthand/enum-typed args set a module-level `enumProvider` (from `STPALib.EnumProviders.typeEnum(...)` / `shorthandAndTypeEnum(...)`) plus `forceEnum: true`. Plain STRING/BOOLEAN args get no `enumProvider`.
- `acceptsMultiple: true` → handler receives an array; single → string. Discriminate with `Array.isArray(val)`.
- Multi-unnamed commands: `Array.isArray(vals)` → `STAssert.isStringArray(vals)`, else `throw new TypeError(extTagger('Expected at least N unnamed arguments.'))`.

Globals (readonly, declared in `eslint.config.js`): `SillyTavern`, `jQuery`, `$`, `toastr`, `STPALib`, `getUnstableContext`.

Adding a command — follow the existing pair (canonical forms in `src/core/cmds/lists/search-cmds.js` / `search-handlers.js`):

```js
// X-cmds.js — registration (inside the default-exported async function)
SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: 'list-example',
    callback: exampleHandler,
    unnamedArgumentList: [ SlashCommandArgument.fromProps({
        typeList: [ ARGUMENT_TYPE.LIST, 'variable shorthand' ],
        isRequired: true,
    }) ],
    splitUnnamedArgument: true,
    helpString: '',
    returns: 'What the command returns.',
}));

// X-handlers.js — idiom: closure guard → varParse → type assert → stringify.
// Add the full JSDoc (tag sequence above), incl. @throws for each thrown type.
export async function exampleHandler(args, val) {
    STPALib.STAssert.isString(val, extTagger('The value can not be a closure.'));
    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(list, extTagger('The value must be an array.'));
    return JSON.stringify(list);
}
```

## Important Files

- `manifest.json` — display name, `loading_order: 100`, dependencies (`STLibs-Parse-and-Assert`, `STLibs-Unstable-Context`), entry `dist/main.bundled.js`. 4-space indented (the only file using that style; `package.json` is 2-space).
- `package.json` — scripts, dev deps, npm metadata; non-standard `allowScripts` field pins esbuild@0.28.2's postinstall approval (npm 12 install-script allowlist — re-approve when upgrading esbuild). No `dependencies` field at all; everything is `devDependencies`.
- `webpack.config.js` — entry `src/main.js` → `dist/main.bundled.js`, `esbuild-loader` (jsx loader even for `.js`, `target: 'esnext'`), `resolve.extensions: ['.js']`. `optimization.minimize: false` makes the configured TerserPlugin inert — **minification is off in all modes** despite `--mode production`.
- `eslint.config.js` — the de facto style/contribution guide: JS rules, stylistic rules, JSDoc rules, README heading allowlist, project globals. Type-aware `typescript-eslint` rules apply **only** to `**/*.d.ts`.
- `jsconfig.json` — type-checking config; extends SillyTavern root `../../../../jsconfig.json` with `checkJs: true` (its `types/` include entry is stale — the dir doesn't exist); `"ignoreDeprecations": "6.0"`.
- `global.d.ts` — ambient type imports for SillyTavern core (`../../../../global`) and `../STLibs-Parse-and-Assert/libs`. It does **not** import `STLibs-Unstable-Context` types; those resolve via the ST root.
- `src/utils/{closures,help-strings,logging}.js` — shared helpers.
- `dist/main.bundled.js` — committed build artifact.

## Runtime/Tooling Preferences

- Code targets the **browser** (SillyTavern's runtime): ESLint `globals.browser`; no Node APIs in `src/`.
- ESM only; npm via `package-lock.json` (`npm ci`).
- No `engines`/`packageManager` declared. Effective minimums from deps: **`eslint-plugin-jsdoc@65.7.1` is the strictest → Node `^22.22.2 || >=24.15.0`**; ESLint 10 → `^20.19.0 || ^22.13.0 || >=24`; webpack-cli 7 → `>=20.9.0`. Local env runs Node 24.
- Build = webpack + `esbuild-loader`. No TypeScript compilation — types are JSDoc + `jsconfig.json` only.

## Testing & QA

- **No test framework, no tests, no CI, no coverage tooling** — verified absent in-repo. The parent SillyTavern repo's `.eslintrc.cjs` ignores `public/scripts/extensions/third-party/**`, so this extension's own `eslint.config.js` is the only lint in play. The only quality gates are:
    - `npm run lint` (and `lint:fix`)
    - `npm run build` / `build:dev` — must succeed; rebuild the committed `dist/` after `src/` changes.
- Runtime verification requires a SillyTavern instance with this extension and both dependencies installed: exercise the commands in STscript and watch the browser console (`[Coll-Utils]` prefix). Commands register via `SillyTavern.getContext()` globals, so nothing can be unit-tested headlessly without mocking the entire ST context API.
- There is no README. If adding one: its headings are lint-enforced (`md/allow-heading`, scoped to `**/README.md` only). The H1 is derived from `manifest.json`'s `display_name` (so changing it changes the only allowed H1); allowed: `# STscript Collection Utils`, `## Setup`, `## Usage`, `### Installation`, `### Prerequisites`, `### Developers`, `### Users`. `md/no-trailing-heading-punctuation` and `md/require-capitalization` also apply.