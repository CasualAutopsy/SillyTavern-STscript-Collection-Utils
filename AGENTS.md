# Repository Guidelines

## Project Overview

**STscript Collection Utils** — a SillyTavern third-party extension that registers STscript slash commands (`/list-*` today; `colls`, `dicts`, and macro commands planned). Pure command provider: no UI, no settings panel, no persistence — all state lives in SillyTavern's variable system.

- npm name `sillytavern-stscript-collection-utils`; local dir `SillyTavern-Collection-Tools`; upstream `CasualAutopsy/SillyTavern-STscript-Collection-Utils`.
- v0.1.0, AGPL-3.0-only, private, ESM (`"type": "module"`).
- Hard runtime dependency on sibling extension `third-party/STLibs-Parse-and-Assert` (global `STPALib`), declared in `manifest.json`. Closure driving additionally needs `getUnstableContext` from `third-party/STLibs-Unstable-Context` — **undeclared** in the manifest (see Gotchas).

## Architecture & Data Flow

Not a UI extension — a STscript command provider loaded into SillyTavern's browser environment.

1. SillyTavern loads `dist/main.bundled.js` (per `manifest.json`, `loading_order: 100`).
2. Registration chain — each level is a default-exported async function invoking its children: `src/main.js` → `src/core/index.js` → `src/core/cmds/index.js` → `src/core/cmds/lists/index.js` → the six `*-cmds.js` registrars.
3. Each `*-cmds.js` destructures `SlashCommand`, `SlashCommandParser`, `SlashCommandArgument`, `SlashCommandNamedArgument`, `ARGUMENT_TYPE` (plus `t` in `enum-cmds.js`) from `SillyTavern.getContext()` **at module top level**, then registers via `SlashCommandParser.addCommandObject(SlashCommand.fromProps({ ... }))` with `callback` pointing at a handler.
4. Handlers receive `(args, val | vals)` and:
   - Validate with `STPALib.STAssert.isString` / `isClosure` / `isArray` / `isStringArray` — throws `TypeError` with `extTagger`-prefixed messages (`[Coll-Utils] ` prefix). No `try/catch` anywhere.
   - Resolve arguments: `STParse.parse` (literal → value), `STParse.varParse(str, args._scope)` (variable shorthand → value; also used for plain strings), `STParse.toInteger` / `toNumber` / `toBoolean`.
   - Mutation commands (`mut-handlers.js` only) obtain a getter/setter pair via `STParse.mutParse(varName, args._scope)`, mutate, write back with `set(...)`.
   - Return a **string** — raw string passthrough, otherwise `JSON.stringify`; booleans/indices via `.toString()`.
5. Closure commands drive ST core closure objects via top-level `await getUnstableContext.category('$SlashCommand/Closures')` (`SlashCommandNamedArgumentAssignment` / `SlashCommandBreakController`).

Implemented commands — **33 total**, all in `src/core/cmds/lists/`:

|Family|Commands|Files|
|---|---|---|
|search|`/list-at`, `/list-indexOf`, `/list-find`, `/list-findIndex`|`search-cmds.js`, `search-handlers.js`|
|enum|`/list-entries`, `/list-keys`, `/list-values`, `/list-forEach`|`enum-cmds.js`, `enum-handlers.js`|
|mutate|`/list-push`, `/list-pop`, `/list-unshift`, `/list-shift`, `/list-splice`, `/list-copyWithin`, `/list-fill`, `/list-reverse`|`mut-cmds.js`, `mut-handlers.js`|
|predicate ("predi")|`/list-includes`, `/list-isList`, `/list-every`, `/list-some`|`predi-cmds.js`, `predi-handlers.js`|
|filter|`/list-filter`|`filter-cmds.js`, `filter-handlers.js`|
|transform ("trans")|`/list-map`, `/list-flat`, `/list-flatMap`, `/list-reduce`, `/list-reduceRight`, `/list-join`, `/list-slice`, `/list-toReversed`, `/list-toSpliced`, `/list-with`, `/list-of`, `/list-concat`|`trans-cmds.js`, `trans-handlers.js`|

Gotchas:

- **Closure-driving block is duplicated verbatim** across the search/enum/predi/filter/trans handler files (pad `closure.argumentList` with default-named assignments `item`/`index`/`list` — `acc`/`item`/`index`/`list` for reduce; rebuild `providedArgumentList`; reset `breakController` before each `await closure.execute()`; branch on `result.isAborted`/`result.isBreak`; interpret `result.pipe`). No shared helper exists — changes must touch all copies.
- `getUnstableContext` is used in five of six handler files (all but `mut-handlers.js`) but is **not** declared in `manifest.json` dependencies; it comes from `STLibs-Unstable-Context`.
- `webpack.config.js` sets `optimization.minimize: false`, so the configured TerserPlugin never runs — minification is effectively off. `webpack` itself is not a direct dependency (resolved transitively).
- `enum-handlers.js` names its first param `scope` where every other file uses `args` (same object).
- `copyWithinHandler` throws a plain `Error` **without** `extTagger` — inconsistent with every other throw.
- `helpString` is populated only in `enum-cmds.js` (`t`-tagged template literals); all other families use `''`. Every command sets a `returns:` string.

## Key Directories

- `src/main.js` — entry stub; calls `collUtils()` from core.
- `src/core/` — registration chain (`index.js` → `cmds/index.js` → `cmds/lists/index.js`).
- `src/core/cmds/lists/` — the only implemented feature; strict `X-cmds.js` (registration) / `X-handlers.js` (implementation) pairing, cross-linked via `@see` in `@file` headers.
- `src/core/cmds/colls/`, `src/core/cmds/dicts/`, `src/core/macros/{colls,dicts,lists}/` — `.gitkeep` placeholders. An untracked `src/core/cmds/dicts/roadmap.md` holds a phase plan for the `/dict-*` family (branch `dict-cmds`).
- `src/utils/logging.js` — `extLogger` (console, `[Coll-Utils] ` prefix), `extNotify` (toastr), `extTagger(string)` (prefixes error messages). Handlers only import `extTagger`; `extLogger`/`extNotify` are currently unused.
- `dist/main.bundled.js` — committed webpack bundle; this is what SillyTavern actually loads.

## Development Commands

```sh
npm ci                 # install (package-lock.json present; dev-only deps)
npm run build          # webpack --mode production → dist/main.bundled.js
npm run build:dev      # webpack --mode development
npm run build:watch    # development + watch
npm run lint           # eslint .
npm run lint:fix       # eslint . --fix
```

No test, format, or prepare scripts. After any `src/` change, rebuild (`npm run build`) — `dist/` is committed and the stale bundle is what loads at runtime.

## Code Conventions & Common Patterns

Formatting (ESLint-enforced, `eslint.config.js`):

- 4-space indent, single quotes, semicolons, trailing commas in multiline.
- `object-curly-spacing: always`; empty literals are spaced (`[ ]`, `{ }`, via `stylistic/list-style`). Match the `( )` spacing inside empty call parens used throughout the code (e.g. `collUtils( )`, `list.entries( )`).
- `prefer-const`, `no-var`; unused vars/args allowed only when named `_+`.

JSDoc is required (`eslint-plugin-jsdoc`, `jsdoc/flat/recommended-mixed` — all warn-level):

- Every file starts with a `@file` overview comment.
- Description paragraph, one blank line, then tags in order: `@typedef` → `@param` → `@returns` → `@throws`, with a blank line between tags (`jsdoc/tag-lines`).
- `@throws` required for every thrown error type; handlers document `@returns {Promise<string>}`.
- Types are imported via `@typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments}`-style tags (note: `filter-handlers.js` uses the `.js` extension; others don't).
- Inline `/** @type {...} */` casts for `let` bindings and `vals.shift()` results.

Naming:

- kebab-case filenames; command families paired as `X-cmds.js` / `X-handlers.js`.
- snake_case local variables (`get_length`, `filtered_list`, `closure_break`, `find_last`); camelCase functions/handlers with `Handler` suffix (`atHandler`).
- STscript command names kebab-case with family prefix; multi-word verbs camelCase: `list-<verb>` (e.g. `list-findIndex`, `list-toSpliced`).

Error handling:

- No `try/catch`. Validate with `STPALib.STAssert.*` and throw `TypeError` with `extTagger('...')` messages; every message carries the `[Coll-Utils] ` prefix. Out-of-bounds / empty-reduce cases throw plain `Error` (also tagged).

Async patterns:

- Handlers are `async` and return `Promise<string>`.
- `SillyTavern.getContext()` destructured at module top level; unstable context via top-level `await getUnstableContext.category(...)` in handler files.
- `no-await-in-loop: warn` — use an explicit `eslint-disable-next-line no-await-in-loop` where sequential awaiting is intentional (closure loops).

Argument conventions:

- `splitUnnamedArgument: true` exactly when the first unnamed arg is the target list followed by extra values (push/unshift/splice/toSpliced/concat/of/list-at/list-indexOf); `false` for closure-takeover commands; omitted for pop/shift/reverse/toReversed/join/slice.
- typeLists: target list = `[ARGUMENT_TYPE.LIST, 'variable shorthand']`; extra values = `[STRING, NUMBER, BOOLEAN, LIST, DICTIONARY, 'variable shorthand']` (+ `acceptsMultiple: true` where variadic); closures = `[ARGUMENT_TYPE.CLOSURE]`.
- Multi-unnamed commands: `Array.isArray(vals)` → `STAssert.isStringArray(vals)`, else `throw new TypeError(extTagger('Expected at least N unnamed arguments.'))`.

Globals (readonly, declared in `eslint.config.js`): `SillyTavern`, `jQuery`, `$`, `toastr`, `STPALib`, `getUnstableContext`.

Adding a command — follow the existing pair (full forms in `src/core/cmds/lists/search-cmds.js` / `search-handlers.js`):

```js
// X-cmds.js — registration (inside the default-exported async function)
SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: 'list-example',
    callback: exampleHandler,
    namedArgumentList: [ /* SlashCommandNamedArgument.fromProps({ ... }) */ ],
    unnamedArgumentList: [ SlashCommandArgument.fromProps({
        typeList: [ ARGUMENT_TYPE.LIST, 'variable shorthand' ],
        isRequired: true,
    }) ],
    splitUnnamedArgument: true,
    helpString: '',
    returns: 'What the command returns.',
}));
```

```js
// X-handlers.js — implementation
/**
 * STscript CMD `/list-example` — Does X.
 *
 * @param {NamedArguments} args - The arguments and the STscript scope.
 * @param {UnnamedArguments} val - The value to operate on.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `val` is a closure.
 */
export async function exampleHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(list);
}
```

## Important Files

- `manifest.json` — display name, `loading_order: 100`, dependency `third-party/STLibs-Parse-and-Assert`, entry `dist/main.bundled.js`.
- `package.json` — scripts, dev deps, npm metadata (non-standard `allowScripts` field permits esbuild's postinstall).
- `webpack.config.js` — entry `src/main.js` → `dist/main.bundled.js`, `esbuild-loader` (jsx, `target: 'esnext'`).
- `eslint.config.js` — the de facto style/contribution guide: JS rules, stylistic rules, JSDoc rules, README heading allowlist, project globals.
- `jsconfig.json` — type-checking config; extends SillyTavern root `../../../../jsconfig.json` with `checkJs: true` (its `types/` include entry is stale — the dir doesn't exist).
- `global.d.ts` — ambient type imports: SillyTavern core (`../../../../global`) and `../STLibs-Parse-and-Assert/libs`.
- `src/utils/logging.js` — `extLogger` / `extNotify` / `extTagger`.
- `dist/main.bundled.js` — committed build artifact.

## Runtime/Tooling Preferences

- Code targets the **browser** (SillyTavern's runtime): ESLint `globals.browser`; no Node APIs in `src/`.
- ESM only; npm via `package-lock.json`.
- No `engines`/`packageManager` declared; the toolchain (ESLint 10, webpack-cli 7) requires a recent Node (≥ 20.x) — inferred, not declared.
- Build = webpack + `esbuild-loader`. No TypeScript compilation — types are JSDoc + `jsconfig.json` only; `typescript-eslint` type-aware rules apply solely to `**/*.d.ts`.
- The repo must live inside SillyTavern's `public/scripts/extensions/third-party/` tree: `jsconfig.json` and `global.d.ts` resolve `../../../../` (the SillyTavern root) and the sibling `STLibs-Parse-and-Assert`. Moving the repo breaks type-checking and the runtime dependency.

## Testing & QA

- **No test framework, no tests, no CI.** The only quality gates are:
  - `npm run lint` (and `lint:fix`)
  - `npm run build` / `build:dev` — must succeed; rebuild the committed `dist/` after `src/` changes.
- Runtime verification requires a SillyTavern instance with this extension and its dependencies installed: exercise the commands in STscript and watch the browser console (`[Coll-Utils]` prefix) and toastr notifications.
- If adding a `README.md`: its headings are lint-enforced (`md/allow-heading` in `eslint.config.js`) — only `# STscript Collection Utils`, `## Setup`, `## Usage`, `### Installation`, `### Prerequisites`, `### Developers`, `### Users` are allowed.