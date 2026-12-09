# Integration: STscript, Prompts, Autocomplete & UI

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

Macros are substituted "throughout SillyTavern in prompts, character cards, lorebooks,
Quick Replies, and more" (`@DOCS:macros`, intro). This reference maps the seams where the
macro engine meets the rest of the app.

## STscript / Quick Reply bridge

`SlashCommandClosure.substituteParams(text, scope)` resolves `{{pipe}}`, `{{var::…}}` and
custom scope macros inside STscript text, branching on the engine flag
(`@ST:public/scripts/slash-commands/SlashCommandClosure.js#L155-L217`; branch at `#L174-L176`):

**New engine path** — `substituteWithMacroEngine(text, scope, macroList)`
(`SlashCommandClosure.js#L51-L147`) builds per-call `dynamicMacros` and delegates to
`substituteParams(text, { dynamicMacros })` (`#L137`):

| Dynamic macro | Definition | Cite |
| --- | --- | --- |
| `{{pipe}}` | `() => scope.pipe` (pipe getter walks the scope chain) | `SlashCommandClosure.js#L60-L61`; `@ST:public/scripts/slash-commands/SlashCommandScope.js#L19-L25` |
| `{{var::name}}` / `{{var::name::index}}` | full option object, `strictArgs: false`, `list: { min: 1, max: 2 }`, handler → `scope.getVariable(name, index)`; errors caught → `''` + console warning (legacy replacer halted the script) | `SlashCommandClosure.js#L62-L74`; `scope.getVariable` `SlashCommandScope.js#L86-L105` |
| custom scope macros | keys from `scope.macroList` split on `::` (`key::arg1::arg2`); exact matches preferred over `*` wildcards; values may be strings or closures — closures are re-inserted via a `\uFFF0~CLOSURE~\uFFF0` boundary marker and spliced back into a mixed string/closure list after substitution | `SlashCommandClosure.js#L82-L135`, boundary `#L77-L80`, splice `#L139-L143` |

Because dynamic macros **shadow registered macros of the same name**
(`references/02-registration.md`), a globally registered macro named `pipe`, `var`, or any
custom scope-macro key is overridden inside STscript closure substitution.

**Legacy path** (flag off): one regex handles `{{pipe}}`, `{{var::…}}` and custom macros
with wildcard sorting (`SlashCommandClosure.js#L177-L216`).

### Parser flags & macro indexing

- `PARSER_FLAG.REPLACE_GETVAR` (value 2): "Replace all `{{getvar::}}` and
  `{{getglobalvar::}}` macros with scoped variables to avoid double macro substitution."
  (`@ST:public/scripts/slash-commands/SlashCommandParser.js#L40`, help `#L148`, applied
  `#L1225`.)
- The parser indexes macros (including nested ones, brace-depth tracked) into `macroIndex`
  for autocomplete (`SlashCommandParser.js#L122`, `#L1294-L1339`); cursor-inside-macro
  detection feeds `buildMacroAutoCompleteResult` (`#L494-L514`).

### ⚠ Two distinct variable stores

| Syntax | Reads/writes | Persisted? | Cite |
| --- | --- | --- | --- |
| `{{.name}}`, `{{getvar::name}}`, `{{$name}}`, `{{getglobalvar::name}}` | `getContext().variables.local` / `.global` (character-scoped stores) | yes (character data) | `@ST:public/scripts/macros/engine/MacroCstWalker.js#L656-L658`; `@ST:public/scripts/macros/definitions/variable-macros.js#L8`, `#L29` |
| `{{var::name}}` inside STscript | `SlashCommandScope.variables` with parent-scope chain | no (per script execution) | `SlashCommandClosure.js#L62-L74`; `SlashCommandScope.js#L59-L105` |

They are **not** interchangeable. An STscript `/run` block's `{{set x}}` is invisible to
`{{getvar::x}}`, and vice versa.

## Prompt & generation pipeline

`substituteParams` call sites in the generation path (all
`@ST:public/script.js` unless noted):

| Site | Call | Cite |
| --- | --- | --- |
| prompt manager (group chats) | `substituteParams(prompt.content, { original, groupOverride })` | `@ST:public/scripts/PromptManager.js#L1282-L1283` |
| prefill | `substituteParams(prefill ?? '')` | `script.js#L3963` |
| message content prefix | `prefix + substituteParams(message.content ?? '')` | `script.js#L3972` |
| system prompt | `substituteParams(systemPrompt)` | `script.js#L3982` |
| quiet prompt | `substituteParams(quiet_prompt)` | `script.js#L4410` |
| first chat message | `chat[0].mes = substituteParams(chat[0].mes)` | `script.js#L4517` |
| system prompt override | `substituteParams(system, { original: power_user.sysprompt.content ?? '' })` | `script.js#L4718` |

Character-card fields, lorebook entries and Quick Replies flow through the same
`substituteParams`/closure bridges.

## Autocomplete

`@ST:public/scripts/autocomplete/MacroAutoCompleteHelper.js` exports:

| Function | Purpose | Cite |
| --- | --- | --- |
| `buildMacroAutoCompleteResult(text, cursorPos, opts)` | main entry, called by the slash-command autocomplete | `#L913` |
| `buildEnhancedMacroOptions(context, textUpToCursor, opts)` | macro + argument suggestions | `#L461` |
| `buildVariableShorthandOptions(context, opts)` | `.var`/`$var` suggestions | `#L212` |
| `buildIfConditionOptions(context, allMacros, macroInnerText)` | `{{if}}` condition suggestions | `#L679` |
| `findUnclosedScopes(textUpToCursor)` / regex variant | scoped-block tracking for autocomplete | `#L70`, `#L93` |
| `findMacroAtCursor(text, cursorPos)` | cursor context detection | `#L796` |
| `getVariableNames(scope)` | variable name suggestions | `#L881` |

User-facing behavior (`@DOCS:macros` "Macro Autocomplete"): triggers on `{{` in chat input,
expanded editor, prompt manager; **Ctrl+Space** forces it in other macro fields; opt-in
setting "Show in all macro fields".

## Macro browser UI

- `/? macros` (aliases: `macro`, `4`) → `helpCommandCallback` →
  `sendSystemMessage(system_message_types.MACROS)` (`@ST:public/scripts/slash-commands.js#L6185-L6189`).
- System message renderer opens `MacroBrowser` into the chat (`@ST:public/scripts/system-messages.js#L172-L180`).
- `MacroBrowser.js` exports: `MacroBrowser` class (`#L33`), `getMacrosHelp` (`#L308`),
  `formatMacroSignature` (`#L329`), `createSourceIndicator` (`#L373`),
  `createAliasIndicator` (`#L399`), `createTypeBadge` (`#L413`), `renderMacroDetails` (`#L470`).
  Signatures use `displayOverride` when set, else auto-generate from arg defs with
  optional args in `[brackets]` (`#L322-L330` comment).

## Test suite (behavioral oracle)

Playwright e2e specs, run from `tests/` via `npm run test:e2e` (requires a running ST
instance; `@ST:tests/package.json`):

| Spec | Covers |
| --- | --- |
| `tests/frontend/MacroRegistry.e2e.js` | registration validation, reject cases, `[Macro] Registration Error:` assertions |
| `tests/frontend/MacroEngine.e2e.js` | evaluation pipeline |
| `tests/frontend/MacroLexer.e2e.js` / `MacroParser.e2e.js` | tokenization / grammar |
| `tests/frontend/MacroEnvBuilder.e2e.js` | env construction |
| `tests/frontend/MacroSlashCommands.e2e.js` | STscript bridge |
| `tests/frontend/MacroStoryString.e2e.js` | prompt/story-string substitution |
| `tests/frontend/MacrosParser.e2e.js` | legacy engine |

## Example triad

### Happy path — extension macro usable everywhere (prompt + STscript)

```js
// my-extension/index.js (top level or init)
const ctx = SillyTavern.getContext();

ctx.macros.register('myext-gold', {
    category: 'my-extension',
    description: 'Current gold amount.',
    returns: 'Gold as integer string.',
    returnType: 'integer',
    handler: () => String(ctx.variables.local.get('gold') ?? 0),
});
```

Now `{{myext-gold}}` works in character cards, the prompt manager, Quick Replies and
STscript text alike — all of those flow through `substituteParams` / the closure bridge
above. Inside an STscript `/run` block it can feed other commands, e.g.
`{{setvar::lastGold::{{myext-gold}}}}` (nested resolution, `references/03-syntax.md`).

### Robust variant — dual-engine registration (ships-safe with the flag off)

Pattern copied from the memory extension (`@ST:public/scripts/extensions/memory/index.js#L1119-L1130`):

```js
import { MacrosParser } from '../../macros.js';                       // core-relative
import { macros, MacroCategory } from '../../macros/macro-system.js';

const handler = () => String(computeValue());

if (power_user.experimental_macro_engine) {
    macros.register('myext-value', {
        category: MacroCategory.MISC,
        description: 'Computed value for prompts.',
        handler,
    });
} else {
    MacrosParser.registerMacro('myext-value', handler, 'Computed value for prompts.');
}
```

(Extensions further out of the tree should prefer `getContext().macros` and the deprecated
`getContext().registerMacro` respectively, or feature-detect
`typeof getContext().macros?.register === 'function'`.)

### Anti-pattern → correction

```js
// ✗ ANTI-PATTERNS:
macros.register('pipe', { handler: () => myValue });
// 1. shadows nothing globally but IS shadowed inside STscript closures, where the
//    bridge injects its own dynamic 'pipe' macro (SlashCommandClosure.js#L60-L61) —
//    behavior then differs between prompt text and STscript text
macros.register('var', { handler: () => myValue });
// 2. same for the STscript {{var::…}} bridge macro (#L62-L74)
{{.gold}}   // ✗ expecting this to read an STscript /run scope variable — it reads the
            // persisted character-local store instead (two-stores table above)
```

```js
// ✓ CORRECTED:
macros.register('myext-pipe-value', { handler: () => myValue }); // namespaced name
macros.register('myext-var-value', { handler: () => myValue });
// inside STscript, read scope variables with {{var::name}} and persisted variables
// with {{getvar::name}} / {{.name}} — pick per store, never per familiarity
```