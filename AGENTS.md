# Repository Guidelines

## Project Overview

**STscript Collection Utils** — a SillyTavern third-party extension that registers STscript slash commands (`/list-*` today; future `/coll-*`, `/dict-*`, macro commands). It is a pure command provider: no UI, no settings panel, no persistence — all state lives in SillyTavern's variable system.

- npm name `sillytavern-stscript-collection-utils`; local dir `SillyTavern-Collection-Tools`; upstream repo `CasualAutopsy/SillyTavern-STscript-Collection-Utils`.
- v0.1.0, AGPL-3.0-only, private, ESM (`"type": "module"`).
- Early stage: only the `lists` command family is implemented; `colls`, `dicts`, and `macros` are `.gitkeep` placeholders.
- Hard runtime dependency on the sibling extension `third-party/STLibs-Parse-and-Assert` (global `STPALib`), declared in `manifest.json`.

## Architecture & Data Flow

Not a UI extension — a STscript command provider loaded into SillyTavern's browser environment.

1. SillyTavern loads `dist/main.bundled.js` (per `manifest.json`, after dependencies, `loading_order: 100`).
2. Registration chain — each level is a default-exported async function invoking its children:
   `src/main.js` → `src/core/index.js` → `src/core/cmds/index.js` → `src/core/cmds/lists/index.js` → the five `*-cmds.js` registrars.
3. Each `*-cmds.js` destructures `SlashCommand`, `SlashCommandParser`, `SlashCommandArgument`, `SlashCommandNamedArgument`, `ARGUMENT_TYPE` from `SillyTavern.getContext()` at module top level, then registers commands via `SlashCommandParser.addCommandObject(SlashCommand.fromProps({ ... }))` with `callback` pointing at a handler.
4. Handlers receive `(args, val | vals)` and:
   - Validate inputs with `STPALib.STAssert.isString` / `isClosure` / `isArray` / `isStringArray` — throws `TypeError` with a message tagged by `extTagger` (`[Coll-Utils] ` prefix). No `try/catch` anywhere.
   - Resolve arguments: `STParse.parse` (literal → value), `STParse.varParse(str, args._scope)` (variable shorthand → value), `STParse.toInteger` / `toBoolean`.
   - Mutation commands (`mut-handlers.js`) obtain a getter/setter pair via `STParse.mutParse(varName, args._scope)`, mutate, and write back with `set(...)`.
   - Return a **string** — `JSON.stringify(list)` or `.toString()` — STscript consumes return values for piping.
5. Closure commands (`/list-filter`) use top-level `await getUnstableContext.category('$SlashCommand/Closures')` to get `SlashCommandNamedArgumentAssignment` / `SlashCommandBreakController` and drive ST core closure objects directly.

Implemented commands (all in `src/core/cmds/lists/`):

| Family | Commands | Files |
| --- | --- | --- |
| search | `/list-at`, `/list-indexOf` | `search-cmds.js`, `search-handlers.js` |
| enum | `/list-entries`, `/list-keys`, `/list-values` | `enum-cmds.js`, `enum-handlers.js` |
| mutate | `/list-push`, `/list-pop`, `/list-unshift`, `/list-shift` | `mut-cmds.js`, `mut-handlers.js` |
| predicate ("predi") | `/list-includes`, `/list-isList` | `predi-cmds.js`, `predi-handlers.js` |
| filter | `/list-filter` | `filter-cmds.js`, `filter-handlers.js` |

Gotchas:

- `getUnstableContext` is used in `filter-handlers.js` but is **not** declared in `manifest.json` dependencies (only `STLibs-Parse-and-Assert` is); it comes from the `STLibs-Unstable-Context` extension. Keep this in mind before touching the dependency chain.
- `webpack.config.js` sets `optimization.minimize: false`, so the configured TerserPlugin never runs — minification is effectively off.
- All `helpString` fields are empty strings (commands don't appear in STscript `/help`).
- `filter-handlers.js` mutates ST core closure objects directly — tightly coupled to unstable STscript internals.

## Key Directories

- `src/main.js` — entry stub; calls `collUtils()` from core.
- `src/core/` — registration chain (`index.js` → `cmds/index.js` → `cmds/lists/index.js`).
- `src/core/cmds/lists/` — the only implemented feature; strict `X-cmds.js` (registration) / `X-handlers.js` (implementation) pairing.
- `src/core/cmds/colls/`, `src/core/cmds/dicts/`, `src/core/macros/{colls,dicts,lists}/` — empty `.gitkeep` placeholders for future command families.
- `src/utils/logging.js` — `extLogger` (console, `[Coll-Utils] ` prefix), `extNotify` (toastr), `extTagger(string)` (prefixes error messages).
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

No test or format scripts. After any `src/` change, rebuild (`npm run build`) — `dist/` is committed and the stale bundle is what loads at runtime.

## Code Conventions & Common Patterns

Formatting (ESLint-enforced, `eslint.config.js`):

- 4-space indent, single quotes, semicolons, trailing commas in multiline.
- `object-curly-spacing: always`; empty literals are spaced (`[ ]`, `{ }`, via `stylistic/list-style`). Match the `( )` spacing inside empty call parens used throughout the code (e.g. `collUtils( )`).
- `prefer-const`, `no-var`; unused vars/args allowed only when named `_+`.

JSDoc is required (`eslint-plugin-jsdoc`, `jsdoc/flat/recommended-mixed`):

- Every file starts with a `@file` overview comment.
- Description paragraph, one blank line, then tags in order: `@typedef` → `@param` → `@returns` → `@throws`, with a blank line between tags (`jsdoc/tag-lines`).
- `@throws` required for every thrown error type; handlers document `@returns {Promise<string>}`.
- Types are imported via `@typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments}`-style tags.

Naming:

- kebab-case filenames; command families paired as `X-cmds.js` / `X-handlers.js`.
- snake_case local variables (`get_length`, `filtered_list`, `closure_break`); camelCase identifiers.
- STscript command names kebab-case with family prefix: `list-<verb>`.

Error handling:

- No `try/catch`. Validate with `STPALib.STAssert.*` and throw `TypeError` with `extTagger('...')` messages; every message carries the `[Coll-Utils] ` prefix.

Async patterns:

- Handlers are `async` and return `Promise<string>`.
- `SillyTavern.getContext()` destructured at module top level; unstable context via top-level `await getUnstableContext.category(...)`.
- `no-await-in-loop: warn` — use an explicit `eslint-disable-next-line no-await-in-loop` where sequential awaiting is intentional (see `filter-handlers.js`).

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

- `manifest.json` — SillyTavern extension manifest: display name, `loading_order: 100`, dependency `third-party/STLibs-Parse-and-Assert`, entry `dist/main.bundled.js`.
- `package.json` — scripts, dev deps, npm metadata (non-standard `allowScripts` field permits esbuild's postinstall).
- `webpack.config.js` — build: entry `src/main.js` → `dist/main.bundled.js`, `esbuild-loader` (jsx, `target: 'esnext'`).
- `eslint.config.js` — the de facto style/contribution guide: JS rules, stylistic rules, JSDoc rules, README heading allowlist, project globals.
- `jsconfig.json` — type-checking config; extends SillyTavern root `../../../../jsconfig.json` with `checkJs: true`.
- `global.d.ts` — ambient type imports: SillyTavern core (`../../../../global`) and `../STLibs-Parse-and-Assert/libs`.
- `src/utils/logging.js` — `extLogger` / `extNotify` / `extTagger`.
- `dist/main.bundled.js` — committed build artifact.

## Runtime/Tooling Preferences

- Code targets the **browser** (SillyTavern's runtime): ESLint `globals.browser`; no Node APIs in `src/`.
- ESM only; npm via `package-lock.json`.
- No `engines`/`packageManager` declared; the toolchain (ESLint 10, webpack-cli 7) requires a recent Node (≥ 20.x) — inferred, not declared.
- Build = webpack (pulled in transitively; `webpack-cli` is the direct dep) + `esbuild-loader`. No TypeScript compilation — types are JSDoc + `jsconfig.json` only; `typescript-eslint` type-aware rules apply solely to `**/*.d.ts`.
- The repo must live inside SillyTavern's `public/scripts/extensions/third-party/` tree: `jsconfig.json` and `global.d.ts` resolve `../../../../` (the SillyTavern root) and the sibling `STLibs-Parse-and-Assert`. Moving the repo breaks type-checking and the runtime dependency.

## Testing & QA

- **No test framework, no tests, no CI.** The only quality gates are:
  - `npm run lint` (and `lint:fix`)
  - `npm run build` / `build:dev` — must succeed; rebuild the committed `dist/` after `src/` changes.
- Runtime verification requires a SillyTavern instance with this extension and its dependencies installed: exercise the commands in STscript and watch the browser console (`[Coll-Utils]` prefix) and toastr notifications.
- If adding a `README.md`: its headings are lint-enforced (`md/allow-heading` in `eslint.config.js`) — only `# STscript Collection Utils`, `## Setup`, `## Usage`, `### Installation`, `### Prerequisites`, `### Developers`, `### Users` are allowed.