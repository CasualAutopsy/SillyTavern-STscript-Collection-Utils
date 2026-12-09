---
name: st-macro-engine-api
description: Use when writing code against SillyTavern's macro engine — registering custom `{{macros}}` from ST extensions or third-party plugins, calling `substituteParams` / `MacroEngine.evaluate`, building `MacroEnv`-aware handlers, authoring macro syntax (`{{if}}`, scoped macros, `{{.var}}`/`{{$var}}` shorthands, flags, nesting), or debugging macro resolution errors. Grounds the agent in the verified SillyTavern 1.19.1 API surface so it never invents macro names, registration options, handler fields, or endpoints.
metadata:
  version: "1.0.0"
  api-version: "SillyTavern 1.19.1 (source pinned at commit 4415f91041b9f716b5de6f32b3401684319bd7cc)"
  researched: "2026-12-08"
---

# SillyTavern Macro Engine API

The macro engine is SillyTavern's **client-side** `{{macro}}` substitution system: it
resolves `{{...}}` placeholders in prompts, character cards, lorebooks, Quick Replies,
chat input, and STscript text. As of 1.19.1 there are **two generations**:

- **New engine** (the API this skill documents): chevrotain lexer → parser → CST walker →
  `MacroRegistry`, in `public/scripts/macros/`. Gated by `power_user.experimental_macro_engine`
  (**default `true`**). Supports nesting, scoped macros, `{{if}}`, variable shorthands, flags.
- **Legacy engine**: regex-based `MacrosParser` + `evaluateMacros` in `public/scripts/macros.js`.
  Deprecated; still the fallback when the flag is off.

**This is not an HTTP API.** There is no endpoint, no auth, no rate limit, no pagination,
no versioned URL — the engine is pure in-browser string transformation with zero network
calls (verified: no `fetch`/`XHR`/`ajax` anywhere in `public/scripts/macros/`). Extensions
reach it through `SillyTavern.getContext().macros` and `getContext().substituteParams`.
Never invent HTTP endpoints for macros.

## API version & sources

- **Source (canonical):** SillyTavern `package.json` version **1.19.1**, git
  `1.19.1-73-g4415f9104` — commit `4415f91041b9f716b5de6f32b3401684319bd7cc`
  (2026-11-20), remote `https://github.com/SillyTavern/SillyTavern.git`.
  A stale nested copy (v1.18.0) exists under
  `public/scripts/extensions/third-party/Extension-PromptMirror/repos/SillyTavern/` —
  **never cite it**; the root checkout is canonical (git-describe verified).
- **Docs:** `https://docs.sillytavern.app/usage/core-concepts/macros/`, accessed **2026-12-08**.
- **Verification status:** every fact is **source-verified** against the pinned commit
  and/or the official docs. **No live calls were possible** — no SillyTavern server was
  listening on this machine at research time and the engine has no server-side surface
  (see Open Gaps).

## Citation convention (used in all references/)

| Tag | Resolves to |
| --- | --- |
| `@ST:<repo-relative-path>#L<a>-L<b>` | `https://github.com/SillyTavern/SillyTavern/blob/4415f91041b9f716b5de6f32b3401684319bd7cc/<path>#L<a>-L<b>` |
| `@DOCS:macros` | https://docs.sillytavern.app/usage/core-concepts/macros/ (accessed 2026-12-08) |

Where docs and source disagree, **source wins** and the conflict is flagged inline
(two known conflicts are listed in `references/03-syntax.md` and Open Gaps).

## Workflow

1. **Classify the task:**
   - Register a custom macro from an extension → `references/02-registration.md`
   - Author or review macro syntax in prompt/card/STscript text → `references/03-syntax.md`
   - Call `substituteParams` / write a handler / use the execution context → `references/04-environment.md`
   - Look up a built-in macro's exact name, args, aliases, return → `references/05-builtin-macros.md`
   - Debug a macro that didn't resolve, threw, or leaked raw text → `references/06-errors-and-diagnostics.md`
   - Wire macros into STscript, prompts, autocomplete, or the UI → `references/07-integration.md`
   - Understand the two engines / feature flag / access surface → `references/01-architecture.md`
2. **Check the live registry before relying on a built-in macro:** run `/? macros` in a
   client, or inspect `MacroRegistry.getAllMacros()` at runtime. The catalog in
   `05-builtin-macros.md` is pinned to the commit; extensions add more (e.g. `{{summary}}`,
   `{{charPrefix}}`).
3. **Follow the example triad** in each reference: happy path, robust variant,
   anti-pattern + correction.
4. **Respect the feature flag:** nesting, scoped macros, `{{if}}`, variable shorthands and
   all flags **require** `power_user.experimental_macro_engine` (default on, but users can
   disable it). Legacy-compatible fallbacks are in `references/03-syntax.md`.
5. **Re-verify before big changes:** the pin moves upstream; re-check the cited files if
   the installed SillyTavern differs (module paths under `public/scripts/macros/` are stable).
6. **Read Open Gaps** before assuming anything not covered by a citation.

## Reference index

| File | Contents |
| --- | --- |
| `references/01-architecture.md` | Two engines, feature flag, init chain, access surface (`getContext()`), module map, "no HTTP API" evidence, test suite |
| `references/02-registration.md` | `MacroRegistry.registerMacro` / aliases / unregister / query API, full `MacroDefinitionOptions` reference, validation rules, dynamic macros, legacy bridge, extension examples |
| `references/03-syntax.md` | Macro language: identifiers, separators, nesting, scoped macros, flags, comments, escaping, variable shorthands + operator semantics, `{{if}}`/`{{else}}`, legacy markers, docs/source conflicts |
| `references/04-environment.md` | `substituteParams` options, `MacroEnv` shape, `MacroEnvBuilder` + providers, `MacroExecutionContext` field reference, result normalization, `resolve`/`trimContent`/`normalize` helpers |
| `references/05-builtin-macros.md` | Full built-in macro catalog (names, aliases, args, return types) grouped by definition file + extension-registered macros |
| `references/06-errors-and-diagnostics.md` | Error taxonomy (`MacroRuntimeError` vs internal vs syntax), console log formats, failure semantics (raw passthrough), onboarding popup |
| `references/07-integration.md` | STscript bridge (`{{pipe}}`, `{{var}}`, custom scope macros, wildcards), `PARSER_FLAG.REPLACE_GETVAR`, prompt pipeline, autocomplete, MacroBrowser UI, e2e tests |

## Open Gaps

Everything below is **unverified or contradicted**; do not assert without checking a
running client or newer source.

1. **No live execution was possible.** No SillyTavern server was listening on this machine
   at research time and the engine is browser-side only, so no macro was actually evaluated.
   All facts are static (source at the pinned commit + official docs).
2. **Docs/source conflict — falsy values.** `@DOCS:macros` says `{{if}}` treats `no` as
   falsy; the source's `isFalseBoolean` accepts only `off`, `false`, `0` (plus empty string)
   (`@ST:public/scripts/utils.js#L1036-L1038`). Source wins at this pin; re-check upstream.
3. **Docs/source conflict — `{{charIfNotGroup}}`.** Docs describe it as "Character name
   (empty in groups)"; in source it is a hidden alias of `{{group}}` (returns group member
   names, or the character name in solo chats) (`@ST:public/scripts/macros/definitions/env-macros.js#L30-L36`).
4. **Unimplemented flags.** `!` (immediate), `?` (delayed), `~` (re-evaluate), `>` (filter)
   are parsed but explicitly **not implemented** (`implemented: false` in
   `@ST:public/scripts/macros/engine/MacroFlags.js#L93-L136`); pipe-filter parsing is
   disabled pending SillyTavern issue #5618. Do not rely on them.
5. **`namedArgs` is always `null`** — reserved for future named-argument support
   (`@ST:public/scripts/macros/engine/MacroRegistry.js#L433`). Do not assume named args exist.
6. **Built-in catalog drift.** `references/05-builtin-macros.md` reflects the pinned commit
   only. Core scripts (authors-note, reasoning, memory, stable-diffusion extensions) and
   third-party extensions register additional macros at runtime; the live registry
   (`/? macros`, `MacroRegistry.getAllMacros()`) is authoritative.
7. **Lexer/parser internals** (chevrotain grammar recovery, scoped-block pairing edge
   cases, ~1,400-line `MacroCstWalker` body) were mapped at the API/semantics level, not
   line-audited. The e2e suite in `tests/frontend/Macro*.e2e.js` is the behavioral oracle.
8. **Upstream drift:** the pin is 73 commits past tag `v1.19.1`; newer releases may change
   semantics (the engine is explicitly experimental). Re-verify against the installed version.