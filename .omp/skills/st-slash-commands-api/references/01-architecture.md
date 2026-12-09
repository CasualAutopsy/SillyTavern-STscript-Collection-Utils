# Architecture & Access Patterns

**API version:** SillyTavern 1.19.1, source pinned at commit
`4415f91041b9f716b5de6f32b3401684319bd7cc` (2026-11-20). Researched 2026-12-08.
Citation tags resolve per `../SKILL.md`.

## What the engine is

STscript "is built using the slash commands engine, utilizing command batching, data
piping, macros, and variables" (`@DOCS:stscript`, "What is STscript?"). It is a
browser-side JS engine: a script text is parsed into a closure of command executors,
then executed sequentially against a scope chain, with each command's return value
written to the **pipe** for the next command.

## Execution pipeline (verified)

```
script text
  → SlashCommandParser.parse(text, verifyCommandNames, flags, abortController, debugController)
      (@ST:public/scripts/slash-commands/SlashCommandParser.js#L708)
  → SlashCommandClosure { executorList, scope, argumentList, providedArgumentList,
                          breakController, abortController }
  → closure.execute()  — runs on a COPY of the closure+scope
      (@ST:public/scripts/slash-commands/SlashCommandClosure.js#L241-L254)
  → per executor (SlashCommandClosure.js#L380-L440):
      1. substituteNamedArguments(executor, args)      // builds args[name]
      2. substituteUnnamedArgument(executor, isFirst, args)  // pipe injection
      3. args = { _scope, _parserFlags, _abortController, _debugController,
                 _hasUnnamedArgument }                  // SlashCommandClosure.js#L393-L400
      4. this.scope.pipe = await executor.command.callback(args, value ?? '')
                                                        // SlashCommandClosure.js#L438
      5. any throw is wrapped:
         new SlashCommandExecutionError(ex, ex.message, executor.name,
             executor.start, executor.end,
             fullText.slice(start, end), fullText)      // SlashCommandClosure.js#L440
  → SlashCommandClosureResult { pipe, isBreak, isAborted, isQuietlyAborted,
                                abortReason, isError, errorMessage, interrupt }
      (@ST:public/scripts/slash-commands/SlashCommandClosureResult.js#L1-L10)
```

Key consequence: **a command callback's return value IS the pipe** for the next command.
Callbacks may return `string`, `SlashCommandClosure`, or a Promise of either
(`@ST:public/scripts/slash-commands/SlashCommand.js#L53`).

## Source map

All paths repo-relative at the pinned commit.

| Path | Role |
| --- | --- |
| `public/scripts/slash-commands/SlashCommandParser.js` | Parser + static command registry (`SlashCommandParser.commands`), `PARSER_FLAG`, `addCommandObject` |
| `public/scripts/slash-commands/SlashCommand.js` | Command definition class, `fromProps`, `NamedArguments`/`UnnamedArguments` typedefs |
| `public/scripts/slash-commands/SlashCommandArgument.js` | `ARGUMENT_TYPE`, `SlashCommandArgument`, `SlashCommandNamedArgument` |
| `public/scripts/slash-commands/SlashCommandClosure.js` | Closure model + execution engine (`execute`, `executeDirect`, `executeStep`) |
| `public/scripts/slash-commands/SlashCommandScope.js` | Scope chain, variables, macros, pipe |
| `public/scripts/slash-commands/SlashCommandExecutor.js` | One parsed command invocation (name, arg assignments, offsets) |
| `public/scripts/slash-commands/SlashCommandClosureResult.js` | Execution result object |
| `public/scripts/slash-commands/SlashCommandExecutionError.js` | Execution error wrapper (line/column/hint) |
| `public/scripts/slash-commands/SlashCommandParserError.js` | Parse error (line/column/hint) |
| `public/scripts/slash-commands/SlashCommandAbortController.js` | Abort/pause/continue controller + signal |
| `public/scripts/slash-commands/SlashCommandBreakController.js` | Sticky `isBreak` flag |
| `public/scripts/slash-commands/SlashCommandBreak.js` | `/break` executor subclass (`value` = first unnamed arg) |
| `public/scripts/slash-commands/SlashCommandReturnHelper.js` | `slashCommandReturnHelper` (return-type enum + `doReturn`) |
| `public/scripts/slash-commands/SlashCommandCommonEnumsProvider.js` | `commonEnumProviders` autocomplete providers |
| `public/scripts/slash-commands/SlashCommandEnumValue.js` | `SlashCommandEnumValue`, `enumTypes` |
| `public/scripts/slash-commands.js` | ~7k lines: all built-in command registrations, `executeSlashCommandsWithOptions`, variable command registration |
| `public/scripts/variables.js` | Local/global variable storage + `resolveVariable` |
| `public/scripts/st-context.js` | `getContext()` — the extension-facing API surface |

## How extensions reach the API

`SillyTavern.getContext()` (defined in `@ST:public/scripts/st-context.js`, re-exported
from `public/scripts/extensions.js#L8-L16`) exposes exactly these slash-command members
(`@ST:public/scripts/st-context.js#L190-L200`):

| Export | Notes |
| --- | --- |
| `SlashCommandParser` | static registry + `addCommandObject` |
| `SlashCommand` | `SlashCommand.fromProps({...})` |
| `SlashCommandArgument` | unnamed argument definition |
| `SlashCommandNamedArgument` | named argument definition |
| `SlashCommandEnumValue` | autocomplete enum entries |
| `ARGUMENT_TYPE` | type constants |
| `executeSlashCommandsWithOptions` | run STscript programmatically |
| `registerSlashCommand` | **deprecated** — use `SlashCommandParser.addCommandObject()` |
| `executeSlashCommands` | **deprecated** — use `executeSlashCommandsWithOptions` |

**Not** exposed by `getContext()` (verified by absence in st-context.js): `SlashCommandClosure`,
`SlashCommandBreakController`, `SlashCommandNamedArgumentAssignment`, `SlashCommandAbortController`.
Third-party extensions that need them (e.g. to drive closures) use the sibling
`STLibs-Unstable-Context` extension — see `08-ecosystem.md` and `06-closure-commands.md`.

## Registration rules (verified)

From `SlashCommandParser.addCommandObject` (`@ST:public/scripts/slash-commands/SlashCommandParser.js#L61-L102`):

1. **Reserved prefixes.** A command name (or any alias) starting with `/`, `#`, `:`,
   `parser-flag`, or `breakpoint` (case-insensitive) throws
   `Error('Illegal Name. Slash command name cannot begin with "<prefix>".')` (L66-L71).
2. **Duplicates are not rejected.** Registering an existing name/alias only logs
   `console.trace('WARN: Duplicate slash command registered!', [...])`, then **overwrites**
   the registry entry (L79-L81, L95-L101). Guard yourself if clobbering matters.
3. **Source attribution.** `isExtension` / `isThirdParty` / `source` are derived from the
   registration call-stack: anything registered from a path containing
   `/scripts/extensions/third-party/` is tagged third-party with the extension folder name
   (L83-L93). This only affects help/browser display, not behavior.
4. `addCommandObjectUnsafe` (L74-L102) skips the reserved-prefix check; same registration body.

## Auth & authorization posture

- **No auth of its own.** Slash commands execute with the privileges of the browser
  session that runs them; there is no per-command permission, token, or scope system in
  the engine (verified: no auth check anywhere in `public/scripts/slash-commands/`).
- Commands that call the ST **server** (e.g. character management) use the standard
  session headers from `getRequestHeaders()`:
  `{'Content-Type': 'application/json', 'X-CSRF-Token': <token>}`
  (`@ST:public/script.js#L649-L661`). Never hardcode the token; it is per-session.
- **No HTTP API for slash commands.** Verified: no slash-command route exists under
  `src/endpoints/` (grep for `slash` there matches only unrelated words in
  content-manager/image-metadata/tokenizers). The engine cannot be driven from Node or
  curl; it requires the SillyTavern frontend runtime (DOM, jQuery, toastr).

## Rate limits, pagination, idempotency

- **Rate limits:** none in the engine. The only pacing built-ins are the loop guards
  (`/while`, `/times` cap at 100 iterations unless `guard=off`, `@DOCS:stscript`) and
  `/delay`.
- **Pagination:** not applicable. The closest analog is `/messages names=on/off start-finish`
  with **inclusive** index ranges (`@DOCS:stscript`, "Read messages").
- **Idempotency/retry:** `closure.execute()` runs on a copy of the closure and scope
  (`@ST:.../SlashCommandClosure.js#L241-L244`), so re-executing a parsed closure does not
  taint it — but **side effects are never rolled back** (variables, chat messages, server
  writes). There is no built-in retry/transaction mechanism; write your own.