# Repository Guidelines

## Project Overview

**STscript Collection Utils** — a SillyTavern third-party extension that registers STscript slash commands (`/list-*`, `/dict-*`, `/coll-*`). Pure command provider: no UI, no settings panel, no persistence — all state lives in SillyTavern's variable system.

- npm name `sillytavern-stscript-collection-utils`; local dir `SillyTavern-Collection-Tools`; upstream `CasualAutopsy/SillyTavern-STscript-Collection-Utils`.
- v0.1.0, AGPL-3.0-only (`LICENSE.txt`), private, ESM (`"type": "module"`). Default branch `dev` (`main` also exists).
- Runtime dependencies, both declared in `manifest.json`: sibling extensions `third-party/STLibs-Parse-and-Assert` (global `STPALib`) and `third-party/STLibs-Unstable-Context` (global `getUnstableContext`). The repo **must** live inside SillyTavern's `public/scripts/extensions/third-party/` tree — `jsconfig.json` and `global.d.ts` resolve `../../../../` (the SillyTavern root) and the sibling lib; moving it breaks type-checking and the runtime dependency.

## Architecture & Data Flow

Not a UI extension — a STscript command provider loaded into SillyTavern's browser environment.

1. SillyTavern loads `dist/main.bundled.js` (per `manifest.json`, `loading_order: 100`).
2. Registration chain — each level is a default-exported async function invoking its children (calls are fire-and-forget): `src/main.js` → `src/core/index.js` → `src/core/cmds/index.js` → the three family registrars `src/core/cmds/{colls,dicts,lists}/index.js` → the `*-cmds.js` registrars.
3. Each `*-cmds.js` destructures `SlashCommand`, `SlashCommandParser`, `SlashCommandArgument`, `SlashCommandNamedArgument`, `ARGUMENT_TYPE` from `SillyTavern.getContext()` **at module top level**, then registers via `SlashCommandParser.addCommandObject(SlashCommand.fromProps({ ... }))` with `callback` pointing at a handler.
4. Handlers receive `(args, val | vals)` and:
    - Validate with `STPALib.STAssert.isString` / `isClosure` / `isArray` / `isObject` / `isStringArray` — throws `TypeError` with `extTagger`-prefixed messages (`[Coll-Utils] ` prefix). No `try/catch` anywhere in `src/`.
    - Resolve arguments: `STParse.parse` (literal → value), `STParse.varParse(str, args._scope)` (variable shorthand → value), `STParse.toInteger` / `toNumber` / `toBoolean`.
    - Mutation commands obtain a getter/setter pair via `STParse.mutParse(varName, args._scope)`, mutate, write back with `set(...)`. Dict mut handlers additionally enforce a local `SHORTHAND = /^[@.$][-_a-zA-Z]+$/` regex on the target.
    - Return a **string**: raw-string passthrough (`typeof x === 'string' ? x : JSON.stringify(x)`), containers via `JSON.stringify`, single popped/shifted values via `String(...)`.
5. Closure commands drive ST core closure objects. **Two implementations coexist** — changes must touch both:
    - **lists handlers** (10 closure-driven: forEach, filter, find/findIndex, every/some, map/flatMap/reduce/reduceRight) import `scopeBreaker` and `closureArgHandler` from `src/utils/closures.js`, which owns the top-level `await getUnstableContext.category('$SlashCommand/Closures')`.
    - **dicts handlers** (6 closure-driven: find, every/some, map, reduce, groupBy) do their own top-level `await getUnstableContext.category(...)` and inline the padding with different default names: `value`/`key`/`dict` (find/every/some/map), `acc`/`value`/`key`/`dict` (reduce), `item`/`index`/`list` (groupBy).
    - Per-iteration body is still repeated verbatim in each closure handler: pad `closure.argumentList` with default-named `SlashCommandNamedArgumentAssignment`s, rebuild `providedArgumentList`, reset `closure.breakController = scopeBreaker( )` before each `await closure.execute()` (always carries `// eslint-disable-next-line no-await-in-loop`), then branch on `result.isAborted` / `result.isBreak`. Two break variants: early-return (`return args._scope.pipe`) for forEach/find/every/some; collect-style (break the loop, optionally `return args._scope.pipe` after) for map/flatMap/filter/reduce/groupBy.

Implemented commands — **47 total**, every `X-cmds.js` paired 1:1 with `X-handlers.js` (cross-linked via `@see` in `@file` headers):

|Dir|Commands|
|---|---|
|`colls/`|`coll-entries`, `coll-keys`, `coll-values` — each also registered under `list-*`/`dict-*` aliases|
|`dicts/`|`dict-find`; `dict-assign`, `dict-set`, `dict-delete`, `dict-clear`; `dict-every`, `dict-some`, `dict-includes`, `dict-has`, `dict-isDict`; `dict-map`, `dict-reduce`, `dict-fromEntries`, `dict-groupBy`|
|`lists/`|`list-forEach`; `list-filter`; `list-push`, `list-pop`, `list-unshift`, `list-shift`, `list-splice`, `list-copyWithin`, `list-fill`, `list-reverse`; `list-includes`, `list-isList`, `list-every`, `list-some`; `list-at`, `list-indexOf`, `list-find`, `list-findIndex`; `list-map`, `list-flat`, `list-flatMap`, `list-reduce`, `list-reduceRight`, `list-join`, `list-slice`, `list-toReversed`, `list-toSpliced`, `list-with`, `list-of`, `list-concat`|

Gotchas:

- **`dist/main.bundled.js` is committed and is what ST actually loads.** Forgetting `npm run build` after a `src/` change is the most likely silent failure.
- `coll-*` commands carry `list-*`/`dict-*` aliases, so grepping command names across families shows apparent duplicates (`list-entries` is an alias, not a separate registration in `lists/enum-cmds.js`).
- `list-isList`'s handler is `isArrayHandler` (deliberate mismatch). Pattern: a handler param is named `scope` (not `args`) when only `args._scope` is used (e.g. `isArrayHandler`, `isDictHandler`, colls enum handlers).
- `copyWithinHandler` (`lists/mut-handlers.js`) throws a bare `Error` **without** `extTagger` — the single error-convention violation in the codebase.
- `src/core/cmds/dicts/roadmap.md` is tracked and documents the `Object`-API → command mapping and phase plan, but contains stale claims (e.g. `getUnstableContext` undeclared, `t`-tagged help strings). Verify against code before trusting.
- `extLogger`/`extNotify` in `src/utils/logging.js` are exported but unused; only `extTagger` is used.
- `webpack` is not a direct dependency (transitive peer of `webpack-cli`), yet `webpack.config.js` imports it directly.

## Key Directories

- `src/main.js` — entry stub; calls `collUtils( )` from core.
- `src/core/` — registration chain (`index.js` → `cmds/index.js` → `cmds/{colls,dicts,lists}/index.js`).
- `src/core/cmds/colls/`, `src/core/cmds/dicts/`, `src/core/cmds/lists/` — the implemented features; strict `X-cmds.js` (registration) / `X-handlers.js` (implementation) pairing. `dicts/roadmap.md` holds the phase plan.
- `src/core/macros/{colls,dicts,lists}/` — `.gitkeep` placeholders; nothing imports them.
- `src/utils/` — `closures.js` (`scopeBreaker`, `closureArgHandler`), `help-strings.js` (`simpleHelp`, `complexHelp` — builds autocomplete HTML), `logging.js` (`extLogger` / `extNotify` / `extTagger`).
- `dist/main.bundled.js` — committed webpack bundle (~146 KB, **unminified**).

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

Formatting (ESLint-enforced, `eslint.config.js`):

- 4-space indent (`SwitchCase: 1`, function-declaration parameters first), single quotes, semicolons, trailing commas in multiline.
- `object-curly-spacing: always`; `stylistic/list-style` with `empty: 'always'` → empty literals are spaced: `[ ]`, `{ }`, and empty call parens `( )` (`collUtils( )`, `getContext( )`, `execute( )`). Match this style.
- `prefer-const`, `no-var`; unused vars/args ignored only when named bare `_` (`varsIgnorePattern`/`argsIgnorePattern` are `^_+$` — `_foo` is NOT ignored).

JSDoc is required (`eslint-plugin-jsdoc`, `jsdoc/flat/recommended-mixed` — all warn-level):

- Every file starts with a `@file` overview comment.
- Description paragraph, one blank line, then tags in enforced sequence (`@file` → `@typedef` → `@param` → `@returns` → `@throws`), one blank line between tags (`jsdoc/tag-lines`).
- `@throws` required for every thrown error type; handlers document `@returns {Promise<string>}`.
- Types are imported via `@typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments}`-style tags (note: `filter-handlers.js` uses the `.js` extension; others don't).
- Handler doc first lines follow `` STscript CMD `/name` — <description>. ``
- `helpString` is populated via `src/utils/help-strings.js` (`simpleHelp`/`complexHelp`) in `colls/enum-cmds.js`, `lists/enum-cmds.js`, `lists/filter-cmds.js`; all other commands use `helpString: ''`. Every command sets a `returns:` string.

Naming:

- kebab-case filenames; command families paired as `X-cmds.js` / `X-handlers.js`.
- snake_case local variables (`get_length`, `filtered_list`, `closure_break`, `start_index`); SCREAMING_CASE for regex constants (`SHORTHAND`); camelCase module-level enum providers (`shorthandListProv`).
- camelCase functions/handlers with `Handler` suffix (`atHandler`); index imports use the `CMD` suffix (`enumCMDs`, `dictCMDs`, `listCMDs`).
- STscript command names kebab-case with family prefix; multi-word verbs camelCase: `list-findIndex`, `dict-fromEntries`, `list-toSpliced`.

Error handling:

- No `try/catch`. Validate with `STPALib.STAssert.*` and throw `TypeError` with `extTagger('...')` messages; every message carries the `[Coll-Utils] ` prefix. Out-of-range / empty-reduce state errors throw plain `Error` (also tagged).

Async patterns:

- Handlers are `async` and return `Promise<string>`.
- Top-level `await getUnstableContext.category('$SlashCommand/Closures')` in `utils/closures.js` and the dicts closure handler files.
- `no-await-in-loop: warn` — sequential awaits inside closure loops carry an explicit `eslint-disable-next-line no-await-in-loop`.

Argument conventions:

- `splitUnnamedArgument: true` when the first unnamed arg is the target followed by extra values (`push`/`unshift`/`splice`/`toSpliced`/`concat`/`of`/`at`/`indexOf`/`dict-assign`); `false` for closure-takeover and single-value commands; some single-arg commands (`pop`/`shift`/`copyWithin`/`fill`/`reverse`) omit the key entirely.
- typeLists: target list = `[ARGUMENT_TYPE.LIST, 'variable shorthand']`; dict target = `ARGUMENT_TYPE.DICTIONARY`; extra values = `[STRING, NUMBER, BOOLEAN, LIST, DICTIONARY, 'variable shorthand']` (+ `acceptsMultiple: true` where variadic); closures = `[ARGUMENT_TYPE.CLOSURE]`.
- Shorthand/enum-typed args set a module-level `enumProvider` (from `STPALib.EnumProviders.typeEnum(...)` / `shorthandAndTypeEnum(...)`) plus `forceEnum: true`.
- `acceptsMultiple: true` → handler receives an array; single → string. Discriminate with `Array.isArray(val)`.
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

- `manifest.json` — display name, `loading_order: 100`, dependencies (`STLibs-Parse-and-Assert`, `STLibs-Unstable-Context`), entry `dist/main.bundled.js`.
- `package.json` — scripts, dev deps, npm metadata; non-standard `allowScripts` field pins esbuild@0.28.2's postinstall approval (npm 12 install-script allowlist — re-approve when upgrading esbuild).
- `webpack.config.js` — entry `src/main.js` → `dist/main.bundled.js`, `esbuild-loader` (jsx, `target: 'esnext'`), `resolve.extensions: ['.js']`. `optimization.minimize: false` makes the configured TerserPlugin inert — **minification is off in all modes** despite `--mode production`.
- `eslint.config.js` — the de facto style/contribution guide: JS rules, stylistic rules, JSDoc rules, README heading allowlist, project globals.
- `jsconfig.json` — type-checking config; extends SillyTavern root `../../../../jsconfig.json` with `checkJs: true` (its `types/` include entry is stale — the dir doesn't exist); `"ignoreDeprecations": "6.0"`.
- `global.d.ts` — ambient type imports: SillyTavern core (`../../../../global`) and `../STLibs-Parse-and-Assert/libs`.
- `src/utils/{closures,help-strings,logging}.js` — shared helpers.
- `dist/main.bundled.js` — committed build artifact.

## Runtime/Tooling Preferences

- Code targets the **browser** (SillyTavern's runtime): ESLint `globals.browser`; no Node APIs in `src/`.
- ESM only; npm via `package-lock.json` (`npm ci`).
- No `engines`/`packageManager` declared; effective minimums from deps: ESLint 10 → Node `^20.19.0 || ^22.13.0 || >=24`; webpack-cli 7 → `>=20.9.0`; `import.meta.dirname` / JSON import attributes want ≥20.10/22. Local env runs Node 24.
- Build = webpack + `esbuild-loader`. No TypeScript compilation — types are JSDoc + `jsconfig.json` only; `typescript-eslint` type-aware rules apply solely to `**/*.d.ts`.

## Testing & QA

- **No test framework, no tests, no CI, no coverage tooling** — verified absent in-repo and in the parent SillyTavern repo (which ignores `third-party/` entirely). The only quality gates are:
    - `npm run lint` (and `lint:fix`)
    - `npm run build` / `build:dev` — must succeed; rebuild the committed `dist/` after `src/` changes.
- Runtime verification requires a SillyTavern instance with this extension and both dependencies installed: exercise the commands in STscript and watch the browser console (`[Coll-Utils]` prefix).
- There is no README. If adding one: its headings are lint-enforced (`md/allow-heading`, scoped to `**/README.md` only) — only `# STscript Collection Utils`, `## Setup`, `## Usage`, `### Installation`, `### Prerequisites`, `### Developers`, `### Users` are allowed.