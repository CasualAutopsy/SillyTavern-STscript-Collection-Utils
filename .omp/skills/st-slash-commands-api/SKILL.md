---
name: st-slash-commands-api
description: Use when writing code against SillyTavern's slash-command engine (STscript) — registering new `/command`s in ST extensions or third-party plugins, executing STscript from extension code, authoring STscript, consuming closure (`{: ... :}`) arguments inside command handlers, or debugging slash-command parse/execution errors. Grounds the agent in the verified SillyTavern 1.19.1 API surface so it never invents command names, argument types, classes, fields, or endpoints.
metadata:
  version: "1.0.0"
  api-version: "SillyTavern 1.19.1 (source pinned at commit 4415f91041b9f716b5de6f32b3401684319bd7cc)"
  researched: "2026-12-08"
---

# SillyTavern Slash Commands (STscript) API

STscript is SillyTavern's **client-side** scripting engine, built on the slash-command
system: a batch of `/command`s separated by `|`, chained through a data **pipe**, with
variables, closures (`{: ... :}`), and flow control. As an extension developer you
interact with it through the JS classes in `public/scripts/slash-commands/`, exposed to
extensions via `SillyTavern.getContext()`.

**This is not an HTTP API.** There is no REST endpoint, no API key, no versioned URL.
Slash commands run inside the logged-in user's browser session; commands that need the
server use `getRequestHeaders()` (`Content-Type: application/json` + `X-CSRF-Token`) —
see `references/01-architecture.md`. Never invent HTTP endpoints for slash commands.

## API version & sources

- **Source (canonical):** SillyTavern `package.json` version **1.19.1**, git
  `1.19.1-73-g4415f9104` — commit `4415f91041b9f716b5de6f32b3401684319bd7cc`
  (2026-11-20), remote `https://github.com/SillyTavern/SillyTavern.git`.
- **Docs:** `docs.sillytavern.app`, accessed **2026-12-08** (2 pages; see citations).
- **Verification status:** every fact below is **source-verified** against the pinned
  commit and/or the official docs. **No live calls were possible** — no SillyTavern
  server was running and the engine has no server-side surface (see Open Gaps).

## Citation convention (used in all references/)

| Tag | Resolves to |
| --- | --- |
| `@ST:<repo-relative-path>#L<a>-L<b>` | `https://github.com/SillyTavern/SillyTavern/blob/4415f91041b9f716b5de6f32b3401684319bd7cc/<path>` lines a–b |
| `@DOCS:stscript` | https://docs.sillytavern.app/usage/st-script/ (accessed 2026-12-08) |
| `@DOCS:slashlist` | https://docs.sillytavern.app/usage/core-concepts/slashcommands/ (accessed 2026-12-08) |

Docs carry an explicit warning that the built-in command list "is updated rarely" and
`/help slash` in a running client is authoritative. Treat any built-in-command
signature in `references/07-builtin-commands.md` as docs-grade unless it also carries
an `@ST` citation.

## Workflow

1. **Classify the task:**
   - Register a new command → `references/02-registration.md`
   - Run STscript from extension code → `references/03-execution.md`
   - Author/review an STscript script → `references/05-stscript-language.md`, `references/07-builtin-commands.md`
   - Write a command that takes a closure argument → `references/06-closure-commands.md`
   - Work with variables/scope inside a handler → `references/04-scope-variables.md`
   - Debug macro resolution in STscript text (`{{pipe}}`, `{{var::}}`, `{{if}}`, `{{.var}}` shorthands, raw `{{…}}` leaks) → `references/09-macro-engine-bridge.md`
   - Understand where the code lives / how extensions load → `references/01-architecture.md`
2. **Check the live registry before relying on a built-in command's exact arguments:**
   run `/help slash` in a client, or inspect `SlashCommandParser.commands` at runtime
   (`@ST:public/scripts/st-context.js#L190-L200`).
3. **Follow the example triad** in each reference: happy path, robust variant,
   anti-pattern + correction.
4. **Re-verify before big changes:** the pin above is a moving target upstream; if the
   installed SillyTavern differs, re-check the cited files (paths are stable module
   names under `public/scripts/slash-commands/`).
5. **Read Open Gaps** before assuming anything not covered by a citation.

## Reference index

| File | Contents |
| --- | --- |
| `references/01-architecture.md` | Execution pipeline, source map, `getContext()` exposure, registration rules, auth posture, "no HTTP API" evidence |
| `references/02-registration.md` | `SlashCommand.fromProps` fields, argument classes, `ARGUMENT_TYPE`, enum system, return helper + examples |
| `references/03-execution.md` | `executeSlashCommandsWithOptions`, options, result object, abort/pause, full error taxonomy + examples |
| `references/04-scope-variables.md` | `SlashCommandScope` API, pipe semantics, variable tiers (scope/local/global), resolution order + examples |
| `references/05-stscript-language.md` | Language syntax: pipes, closures, escaping, parser flags, loops, break/abort, comments |
| `references/06-closure-commands.md` | Driving `SlashCommandClosure` from handlers: argument padding, break controllers, result branching |
| `references/07-builtin-commands.md` | Built-in command catalog (docs-grade unless `@ST`-cited) |
| `references/08-ecosystem.md` | Extension packaging constraints, sibling libs (STPALib, Unstable Context), stale nested checkouts |
| `references/09-macro-engine-bridge.md` | STscript↔macro-engine bridge (source-verified): flag-gated resolution paths, `{{pipe}}`/`{{var::}}`/custom-macro injection via dynamic macros, two variable stores, `REPLACE_GETVAR`, discovery surfaces |

## Open Gaps

Everything below is **unverified**; do not assert these without checking a running client.

1. **No live execution was possible.** No SillyTavern server process was listening on
   this machine at research time, and the engine is browser-side only, so no command was
   actually executed. All facts are static (source at the pinned commit + docs).
2. **Built-in command argument details** in `references/07-builtin-commands.md` come
   from docs (self-described as "updated rarely"). Source cross-checks cover `/abort`,
   `/fuzzy`, `/pass` (alias `/return`), `/delay`, `/sysname`, `/help` (alias of `/?`),
   `/add` + math family, and the `return=` named argument — the rest is docs-grade.
   Extension-provided commands (`/imagine`, `/websearch`, …) vary by install.
3. **`SlashCommandParser.parse()` internals** (tokenizer, closure nesting, macro-index
   handling) were mapped only at the signature level (`@ST:.../SlashCommandParser.js#L708`);
   the ~650-line parsing body was not line-audited.
4. **`SlashCommandDebugController`, `SlashCommandAutoCompleteNameResult`, `SlashCommandBrowser`**
   exist as modules but their APIs were not documented (not needed for command authoring).
5. **Macro engine** (`{{pipe}}`, `{{var::}}`, `{{getvar::}}` substitution) — now
   source-verified in `references/09-macro-engine-bridge.md` (bridge mechanics, feature
   flag, failure semantics). The engine itself (registration API, syntax, built-in
   catalog) is documented in the sibling skill **`st-macro-engine-api`**
   (`.omp/skills/st-macro-engine-api/`), same commit pin.
6. **Upstream drift:** the pin is 73 commits past tag `v1.19.1`. Newer SillyTavern
   releases may add commands/fields; re-verify against the installed version.

(Resolved during research: STLibs-Unstable-Context exposes exactly two categories —
`$SlashCommand/Closures` and `$SlashCommand/Enums`; both are enumerated in
`references/08-ecosystem.md`.)