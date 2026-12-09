# Macro Engine Bridge (complementary — source-verified)

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

The sibling skill **`st-macro-engine-api`** documents the macro engine itself (registration,
syntax, environment, catalog, errors). This file covers only the **STscript-side bridge**
— how `{{pipe}}`, `{{var::…}}` and custom scope macros are resolved inside command
execution — with source citations the older docs-grade references lacked.

## Feature flag governs the resolution path

`power_user.experimental_macro_engine`, **default `true`**
(`@ST:public/scripts/power-user.js#L303`; toggle UI `@ST:public/index.html#L5516-L5517`).
`SlashCommandClosure.substituteParams` branches on it
(`@ST:public/scripts/slash-commands/SlashCommandClosure.js#L174-L176`):

- **Flag on** → `substituteWithMacroEngine` (`SlashCommandClosure.js#L51-L147`): builds
  per-call `dynamicMacros` and delegates to `substituteParams(text, { dynamicMacros })`
  (`#L137`), i.e. the new chevrotain macro engine
  (`@ST:public/scripts/macros/engine/MacroEngine.js#L117-L159`).
- **Flag off** → one legacy regex resolves `{{pipe}}`, `{{var::name(::index)?}}` and
  custom scope macros (`SlashCommandClosure.js#L177-L216`).

Consequence: nesting, scoped macros (`{{if …}}…{{/if}}`), `{{.var}}`/`{{$var}}` shorthands
and macro flags only resolve correctly with the flag on. With it off, STscript detects such
syntax in substituted text and shows a one-time onboarding popup offering to enable the
engine (`@ST:public/script.js#L2852-L2865`;
`@ST:public/scripts/macros/engine/MacroDiagnostics.js#L33-L68`).

## How the bridge injects STscript semantics (flag-on path)

`substituteWithMacroEngine(text, scope, macroList)` (`SlashCommandClosure.js#L51-L147`):

| Macro | Mechanism | Cite |
| --- | --- | --- |
| `{{pipe}}` | dynamic macro `() => scope.pipe` (scope-chain getter) | `#L60-L61`; `@ST:public/scripts/slash-commands/SlashCommandScope.js#L19-L25` |
| `{{var::name}}` / `{{var::name::index}}` | dynamic macro def: `strictArgs: false`, `list: { min: 1, max: 2 }`, handler → `scope.getVariable(name, index)`; throws caught → `''` + console warning (the legacy replacer **halted the script** on unknown variables — the new path does not) | `#L62-L74`; `scope.getVariable` `SlashCommandScope.js#L86-L105` |
| custom scope macros | `scope.macroList` keys split on `::`; exact matches beat `*` wildcards (sorted `#L98-L104`); string values inline, closure values re-inserted via a `\uFFF0~CLOSURE~\uFFF0` boundary marker and spliced into a mixed string/closure list post-substitution | `#L82-L135`, `#L77-L80`, `#L139-L143` |

Dynamic macros **shadow globally registered macros of the same name** inside this path
(`@ST:public/scripts/macros/engine/MacroEngine.js#L178-L218`), so a user macro named `pipe`
or `var` cannot break STscript substitution — but it also means extension-registered macros
with those names behave differently inside vs outside STscript. Avoid such names.

`scope.macroList` merges own + ancestor scope macros (`SlashCommandScope.js#L15-L16`);
`setMacro(key, value, overwrite = true)` writes `scope.macros` (`#L42-L46`) — this is what
`/let`-style scoped macros and closure arguments use.

## Two variable stores — source-level distinction

`04-scope-variables.md` documents the tiers from the docs' view. At the source level the
**macro engine's** variable macros and **STscript's** scope variables are disjoint:

| Syntax | Store | Persistence | Cite |
| --- | --- | --- | --- |
| `{{getvar::x}}`, `{{setvar::x::v}}`, `{{.x}}`, `{{.x = v}}`, `{{$x}}` | `getContext().variables.local` / `.global` (character data) | persists per character | `@ST:public/scripts/macros/definitions/variable-macros.js#L8`, `#L29`; `@ST:public/scripts/macros/engine/MacroCstWalker.js#L656-L658` |
| `{{var::x}}` in STscript text | `SlashCommandScope.variables` + parent chain | per script execution / closure call | `SlashCommandClosure.js#L62-L74`; `SlashCommandScope.js#L59-L105` |

Variable **shorthand** operators (`{{.x++}}`, `{{.x ||= 5}}`, `{{.x > 3}}`, …) are part of
the macro engine, not STscript; full operator table in
`st-macro-engine-api/references/03-syntax.md`.

## `REPLACE_GETVAR` parser flag (source-verified)

`PARSER_FLAG.REPLACE_GETVAR` (value 2; help text "Replace all `{{getvar::}}` and
`{{getglobalvar::}}` macros with scoped variables to avoid double macro substitution.")
(`@ST:public/scripts/slash-commands/SlashCommandParser.js#L40`, `#L148`), applied at
parse time `#L1225`. The docs-grade description in `05-stscript-language.md` §Parser Flags
matches; the mechanism rewrites those macros into injected scoped-variable executors so
variable content containing macro-like text is not re-substituted.

## Discovery surfaces (STscript-adjacent)

- `/? macros` (aliases `macro`, `4`) renders the **MacroBrowser** into the chat
  (`@ST:public/scripts/slash-commands.js#L6185-L6189`;
  `@ST:public/scripts/system-messages.js#L172-L180`; browser
  `@ST:public/scripts/macros/engine/MacroBrowser.js#L33`).
- Typing `{{` in chat input / prompt manager / expanded editor triggers macro
  autocomplete; **Ctrl+Space** forces it in other macro fields
  (`@ST:public/scripts/autocomplete/MacroAutoCompleteHelper.js#L913`;
  https://docs.sillytavern.app/usage/core-concepts/macros/ "Macro Autocomplete", accessed 2026-12-08).
- The parser indexes nested macros (brace-depth tracked) for that autocomplete
  (`SlashCommandParser.js#L122`, `#L1294-L1339`, cursor detection `#L494-L514`).

## Failure semantics worth knowing in STscript context

- Unknown macro name → **no error, no log**; the raw `{{…}}` stays in the substituted text
  (`@ST:public/scripts/macros/engine/MacroEngine.js#L216-L218`).
- Handler throw / arg-type violation (`strictArgs` default true) → `[Macro] Warning:` or
  `[Macro] Error:` in console; raw `{{…}}` remains in the output
  (`MacroEngine.js#L229-L237`; taxonomy in
  `st-macro-engine-api/references/06-errors-and-diagnostics.md`).
- `{{var::x}}` for a missing scope variable no longer halts execution (flag-on path);
  it warns and expands to `''` (`SlashCommandClosure.js#L66-L72`).