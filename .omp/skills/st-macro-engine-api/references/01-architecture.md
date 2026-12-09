# Architecture & Access Patterns

**API version:** SillyTavern 1.19.1, source pinned at commit
`4415f91041b9f716b5de6f32b3401684319bd7cc` (2026-11-20). Researched 2026-12-08.
Citation tags resolve per `../SKILL.md`.

## What the engine is

Macros are "dynamic placeholders that get replaced with actual values when text is
processed … used throughout SillyTavern in prompts, character cards, lorebooks, Quick
Replies, and more" (`@DOCS:macros`, intro). The engine is a **browser-side JS library**:
input text in, resolved string out. There is no server component.

## Two generations, one feature flag

| | Legacy engine | New engine (this skill) |
| --- | --- | --- |
| Code | `public/scripts/macros.js` — `MacrosParser` class + `evaluateMacros()` | `public/scripts/macros/` — chevrotain pipeline + `MacroRegistry` |
| Mechanism | Ordered regex replacement passes (`@ST:public/scripts/macros.js#L610-L715`) | Lex → parse (CST) → walk → registry handlers (`@ST:public/scripts/macros/engine/MacroEngine.js#L117-L159`) |
| Nesting | Not reliably supported | Supported, inner-first (`@DOCS:macros`, "Nested Macros") |
| Scoped macros / `{{if}}` / shorthands / flags | No | Yes |
| Status | **Deprecated** (`@ST:public/scripts/macros.js#L38-L41`) | Active, gated by flag |

**Feature flag:** `power_user.experimental_macro_engine`, default **`true`**
(`@ST:public/scripts/power-user.js#L303`). UI toggle: User Settings → "Experimental Macro
Engine" (`@ST:public/index.html#L5516-L5517`; handler `@ST:public/scripts/power-user.js#L3892-L3893`).
`@DOCS:macros` frontmatter: "enabled by default for new installations."

Routing happens in `substituteParams` (`@ST:public/script.js#L2984-L3018`):

- options-object call **and** flag on → new engine: `MacroEnvBuilder.buildFromRawEnv(ctx)`
  → `MacroEngine.evaluate(content, env)` (`@ST:public/script.js#L3004-L3017`).
- flag off **or** legacy positional signature → `substituteParamsLegacy`
  (`@ST:public/script.js#L2834-L2964`) → `evaluateMacros` (regex engine).
- When the flag is off and new-engine-only syntax is detected (`{{if`, `{{/`, flags,
  `.var`/`$var`, nesting, greeting macros), a one-time onboarding popup offers to enable
  the engine (`@ST:public/script.js#L2852-L2865`; `@ST:public/scripts/macros/engine/MacroDiagnostics.js#L33-L68`).

Both engines stay registered in parallel: `MacrosParser.registerMacro` bridges into the
new registry when the flag is on (`@ST:public/scripts/macros.js#L81-L117`), and
`initMacros()` only registers the two legacy-only macros (`lastGenerationType`,
`isMobile`) through `MacrosParser` when the flag is off (`@ST:public/scripts/macros.js#L717-L747`).

## Initialization chain (verified)

```
app init → initMacros()                       (@ST:public/scripts/macros.js#L717)
  → initRegisterMacros()                      (@ST:public/scripts/macros/macro-system.js#L66-L85)
      registerCoreMacros()      → {{space}} {{newline}} {{noop}} {{trim}} {{if}} {{else}}
                                  {{input}} {{maxPrompt}} {{maxContext}} {{maxResponse}}
                                  {{reverse}} {{//}} {{roll}} {{random}} {{pick}} {{banned}} {{outlet}}
      registerEnvMacros()       → names + character-card + system macros
      registerStateMacros()     → {{lastGenerationType}} {{hasExtension}}
      registerChatMacros()      → chat/swipe inspection macros
      registerTimeMacros()      → time/date macros
      registerVariableMacros()  → {{setvar}} … {{getglobalvarkey}} family
      registerInstructMacros()  → instruct/system-prompt template macros
```

Order matters only for registration; lookup is by name. Core scripts register more macros
outside this chain: `authorsNote`/`charAuthorsNote`/`defaultAuthorsNote`
(`@ST:public/scripts/authors-note.js#L589-L603`), `reasoningPrefix`/`reasoningSuffix`/
`reasoningSeparator` (`@ST:public/scripts/reasoning.js#L1195-L1212`), and extensions such
as memory (`{{summary}}`, `@ST:public/scripts/extensions/memory/index.js#L1119-L1130`) and
stable-diffusion (`{{charPrefix}}`/`{{charNegativePrefix}}`,
`@ST:public/scripts/extensions/stable-diffusion/index.js#L5977-L5997`).

## Access surface for extensions

`SillyTavern.getContext()` exposes (`@ST:public/scripts/st-context.js`):

| Context field | What it is | Cite |
| --- | --- | --- |
| `macros` | The `macros` façade: `{ engine, registry, envBuilder, lexer, parser, cstWalker, category, valueType, register, registerAlias }` | import `@ST:public/scripts/st-context.js#L113`; exposed `#L270`; façade defined `@ST:public/scripts/macros/macro-system.js#L44-L60` |
| `substituteParams(content, options)` | Main substitution entry point | `@ST:public/scripts/st-context.js#L188-L189`; impl `@ST:public/script.js#L2984-L3018` |
| `substituteParamsExtended` | **Deprecated** wrapper → `substituteParams(content, { dynamicMacros, postProcessFn })` | `@ST:public/script.js#L2812-L2820` |
| `registerMacro` / `unregisterMacro` | **Deprecated** — bound to legacy `MacrosParser`; use `macros.register` / `macros.registry.unregisterMacro` | `@ST:public/scripts/st-context.js#L204-L207` |

`macros.register(name, options)` is `MacroRegistry.registerMacro` bound to the singleton
(`@ST:public/scripts/macros/macro-system.js#L58-L59`). `MacroCategory` and `MacroValueType`
are re-exported from `macro-system.js` (`#L27`) and available as `macros.category` /
`macros.valueType`.

## Module map

All paths repo-relative at the pinned commit.

| Path | Role |
| --- | --- |
| `public/scripts/macros/macro-system.js` | Entry point: `macros` façade, `initRegisterMacros()`, typedef re-exports |
| `public/scripts/macros/engine/MacroRegistry.js` | Singleton registry: register/alias/unregister/query, `executeMacro`, option validation, arg type checks |
| `public/scripts/macros/engine/MacroEngine.js` | Singleton evaluator: `evaluate`, pre/post-processors, dynamic-macro resolution, result normalization, scoped-content trimming |
| `public/scripts/macros/engine/MacroLexer.js` | Chevrotain lexer: tokens, modes, `MACRO_IDENTIFIER_PATTERN`, variable-shorthand pattern |
| `public/scripts/macros/engine/MacroParser.js` | Chevrotain CST parser: `document`/`macro`/`macroBody`/`variableExpr` rules, `parseDocument` |
| `public/scripts/macros/engine/MacroCstWalker.js` | CST evaluation: document items, scoped-block pairing, nested resolution, variable expressions |
| `public/scripts/macros/engine/MacroEnvBuilder.js` | Builds `MacroEnv` from raw context; env provider registration |
| `public/scripts/macros/engine/MacroEnv.types.js` | JSDoc typedefs only: `MacroEnv`, `DynamicMacroValue`, names/character/system/functions shapes |
| `public/scripts/macros/engine/MacroFlags.js` | Flag enum + per-flag `implemented` metadata |
| `public/scripts/macros/engine/MacroDiagnostics.js` | Error creation (`MacroRuntimeError`), console logging, onboarding popup |
| `public/scripts/macros/engine/MacroBrowser.js` | User-facing macro browser UI (`MacroBrowser`, `getMacrosHelp`, `formatMacroSignature`, …) |
| `public/scripts/macros/definitions/*.js` | Built-in macro definition groups (core, env, state, chat, time, variable, instruct) |
| `public/scripts/macros.js` | **Legacy** engine: deprecated `MacrosParser`, `evaluateMacros`, `initMacros` |
| `public/script.js` | `substituteParams` / `substituteParamsLegacy` / `substituteParamsExtended` |
| `public/scripts/autocomplete/MacroAutoCompleteHelper.js` | `{{` autocomplete in macro-supporting fields |
| `tests/frontend/Macro*.e2e.js` | Playwright e2e suite for the engine |

## "No HTTP API" evidence (auth / rate limits / pagination / idempotency = N/A)

- `grep -rn "fetch(\|XMLHttpRequest\|axios\|\.ajax" public/scripts/macros/` → **zero
  matches** at the pinned commit (verified during research, 2026-12-08).
- All handlers read from in-memory state (`chat`, `chat_metadata`, `power_user`, DOM) or
  the `MacroEnv` passed in; nothing leaves the browser.
- Consequently: **no authentication/authorization scheme, no endpoints, no request/response
  payloads over the wire, no error codes (HTTP or otherwise), no rate limits, no pagination,
  no idempotency/retry semantics.** The closest analogues: registration returns
  `MacroDefinition | null` / `boolean`, and evaluation failures degrade to raw-text
  passthrough (`references/06-errors-and-diagnostics.md`).
- The only server interaction in the surrounding app is SillyTavern's own REST API
  (out of scope; see the `st-slash-commands-api` skill for its auth posture).

## Tests (behavioral oracle)

Playwright e2e specs exist for every engine module
(`tests/frontend/MacroEngine.e2e.js`, `MacroEnvBuilder.e2e.js`, `MacroLexer.e2e.js`,
`MacroParser.e2e.js`, `MacroRegistry.e2e.js`, `MacroSlashCommands.e2e.js`,
`MacroStoryString.e2e.js`, `MacrosParser.e2e.js`). Run from `tests/`:
`npm run test:e2e` (`@ST:tests/package.json`). They require a running ST instance
(`testSetup.awaitST`). Example assertion pattern: registering an invalid name logs
`[Macro] Registration Error:` and returns `null`
(`@ST:tests/frontend/MacroRegistry.e2e.js#L44-L60`).

## User-facing discovery surfaces

- `/? macros` (aliases `macro`, `4`) → `system_message_types.MACROS` → renders
  `MacroBrowser` into the chat (`@ST:public/scripts/slash-commands.js#L6185-L6189`;
  `@ST:public/scripts/system-messages.js#L172-L180`).
- Type `{{` in any macro-supporting field for autocomplete; **Ctrl+Space** forces it in
  other fields (`@DOCS:macros`, "Macro Autocomplete"); helper exports in
  `@ST:public/scripts/autocomplete/MacroAutoCompleteHelper.js#L913` (`buildMacroAutoCompleteResult`).