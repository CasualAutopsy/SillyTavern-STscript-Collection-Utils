# Programmatic Execution & Error Handling

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

## `executeSlashCommandsWithOptions(text, options)`

Exposed via `SillyTavern.getContext()` (`@ST:public/scripts/st-context.js#L196`);
defined at `@ST:public/scripts/slash-commands.js#L6989-L7078`.

```ts
executeSlashCommandsWithOptions(text: string, options?: {
    handleParserErrors?: boolean;    // default true — toast + swallow, vs throw
    scope?: SlashCommandScope;       // default null — parent scope for execution
    handleExecutionErrors?: boolean; // default false — throw vs toast + result.isError
    parserFlags?: ParserFlags;       // default null — {STRICT_ESCAPING, REPLACE_GETVAR}
    abortController?: SlashCommandAbortController; // default null (a fresh one is created)
    debugController?: SlashCommandDebugController; // default null
    onProgress?: (done: number, total: number) => void; // default null
    source?: string;                 // default null — provenance label (e.g. QR name)
}): Promise<SlashCommandClosureResult | null>
```

Options typedef: `@ST:public/scripts/slash-commands.js#L6872-L6882`.

Behavior (all `@ST:public/scripts/slash-commands.js#L6989-L7078` unless noted):

1. `if (!text) return null;` (L6990-L6992).
2. Parse via `parser.parse(text, true, parserFlags, abortController ?? new SlashCommandAbortController())`;
   the parsed closure's `scope.parent` is set to `options.scope` (L7005-L7009).
3. **Parser error** (`SlashCommandParserError`): if `handleParserErrors`, show a
   `toastr.error` toast titled `SlashCommandParserError` with `message`,
   `Line: n Column: n`, and the `hint` block; click opens a popup; **returns an empty
   `SlashCommandClosureResult`** (all fields default). Otherwise rethrows (L7010-L7030).
4. Execute: `await closure.execute()` (L7032).
5. **Abort**: if `result.isAborted && !result.isQuietlyAborted` →
   `toastr.warning(result.abortReason, 'Command execution aborted')`, then the
   controller is marked quiet for downstream handling (L7034-L7038).
6. **Execution error**: if `handleExecutionErrors`, `SlashCommandExecutionError` →
   toast titled `SlashCommandExecutionError` (message + line/column + hint); any other
   error → `toastr.error(e.message)`; then returns a result with `isError = true`,
   `errorMessage = e.message`. Otherwise rethrows (L7040-L7072).

There is **no built-in retry**. A failed batch is not re-run; side effects already
performed stay performed (see `01-architecture.md` §Idempotency).

## Result object: `SlashCommandClosureResult`

`@ST:public/scripts/slash-commands/SlashCommandClosureResult.js#L1-L10`

| Field | Type | Default | Set when |
| --- | --- | --- | --- |
| `pipe` | `string` | — | Normal completion: `scope.pipe` at end (`SlashCommandClosure.js#L369`) |
| `isBreak` | `boolean` | `false` | A `/break` was hit in this closure (`SlashCommandClosure.js#L369`) |
| `isAborted` | `boolean` | `false` | Abort controller fired mid-run (`SlashCommandClosure.js#L469-L472`) |
| `isQuietlyAborted` | `boolean` | `false` | Abort was silent (`signal.isQuiet`) |
| `abortReason` | `string` | — | `signal.reason.toString()` |
| `isError` | `boolean` | `false` | Handler threw and `handleExecutionErrors` was on |
| `errorMessage` | `string` | — | `e.message` of the thrown error |
| `interrupt` | `boolean` | `false` | Reserved; not set by the core engine paths reviewed |

## `executeSlashCommandsOnChatInput(text, options)`

`@ST:public/scripts/slash-commands.js#L6884-L6897` — for running scripts "as if typed
in the chat bar" (progress UI + pause/stop buttons). Options: `scope`, `parserFlags`,
`clearChatInput` (default `false`), `source`. Re-entrancy guard: returns `null` if a
chat-input execution is already running (`isExecutingCommandsFromChatInput`, L6897-L6898).
Also exposed: `pauseScriptExecution()` / `stopScriptExecution()` (L6825, L6840).

## Abort / pause / continue

`SlashCommandAbortController` (`@ST:.../SlashCommandAbortController.js#L1-L34`):

```ts
controller.abort(reason = 'No reason.', isQuiet = false); // sets signal, dispatches 'abort'
controller.pause(reason = 'No reason.');                  // dispatches 'pause'
controller.continue(reason = 'No reason.');               // dispatches 'continue'
controller.signal; // { isQuiet, paused, aborted, reason } — SlashCommandAbortSignal
```

The engine checks the controller **between commands** (`testPaused`/`testAbortController`,
`@ST:.../SlashCommandClosure.js#L462-L478`): a paused script polls every 200 ms; an
aborted script stops at the next command boundary and yields the abort result.
Long-running handlers can also check `args._abortController.signal.aborted` themselves.

User-facing `/abort` command (`@ST:public/scripts/slash-commands.js#L2364-L2383`):
named `quiet` (`BOOLEAN`, default `'true'`), unnamed `reason` (`STRING`). Callback:
`_abortController.abort(reason || '/abort command executed', !isFalseBoolean(quiet ?? 'true'))`
(L4276).

## Error taxonomy (no HTTP-style codes)

| Class | Thrown by | Constructor / fields | Location |
| --- | --- | --- | --- |
| `SlashCommandParserError` | Parser, before execution | `(message, text, index)`; getters `.line`, `.column`, `.hint` | `@ST:.../SlashCommandParserError.js#L1-L50` |
| `SlashCommandExecutionError` | Engine, wrapping **any** throw from a command callback | `(cause, message, commandName, start, end, commandText, fullText)`; getters `.index` (=start), `.line`, `.column`, `.hint`; `.cause` = original error | `@ST:.../SlashCommandExecutionError.js#L1-L59`; wrap site `SlashCommandClosure.js#L440` |
| `SlashCommandScopeVariableNotFoundError` | `scope.setVariable` / `getVariable` for unknown var | message ``No such variable: "<key>"`` | `@ST:.../SlashCommandScope.js#L84, L107, L115` |
| `SlashCommandScopeVariableExistsError` | `scope.letVariable` when the name already exists in that scope | message ``Variable named "<key>" already exists.`` | `@ST:.../SlashCommandScope.js#L56, L112` |
| Plain `Error` / `TypeError` | Your callback (or built-ins) | — | wrapped into `SlashCommandExecutionError` before surfacing |

`.hint` renders up to 3 preceding lines plus a `^^^^^` caret under the error offset —
the same block shown in toasts (`SlashCommandExecutionError.js#L16-L48`).

**Message format convention for your own handlers:** throw `Error`/`TypeError` with a
human-readable message; the engine adds position context. If you want the error to carry
provenance, prefix it yourself (the engine does not add one).

## Examples

### Happy path — run a script and read the pipe

```js
const { executeSlashCommandsWithOptions } = SillyTavern.getContext();

const result = await executeSlashCommandsWithOptions('/pass 3.7 | /round', {
    handleParserErrors: true,
    handleExecutionErrors: true,
});
// result.pipe === '4'.
// /round was parsed with ZERO unnamed arguments, so the pipe ("3.7") was injected
// (SlashCommandClosure.js#L558-L561); the math result is stringified
// (variables.js performOperation → String(result)).
// NOTE: '/pass 42 | /add 8' would yield '8', NOT '50': /add received an explicit
// unnamed arg, so the pipe is NOT injected (see 02-registration.md §UnnamedArguments).
if (result.isError) console.error('script failed:', result.errorMessage);
```

### Robust variant — own scope, abort button, progress

```js
const {
    executeSlashCommandsWithOptions,
} = SillyTavern.getContext();
// SlashCommandAbortController is NOT in getContext(); ST core modules are not
// importable from a bundled extension. Options that accept it (abortController)
// can be omitted to let the engine create one, or obtained via a sibling lib
// (08-ecosystem.md) if you must drive abort/pause yourself.

const controllerOptions = {
    handleParserErrors: true,     // never let a parse error escape as an exception
    handleExecutionErrors: false, // let execution errors throw so we can catch precisely
    source: 'my-extension:auto',
    onProgress: (done, total) => console.debug(`progress ${done}/${total}`),
};

try {
    const result = await executeSlashCommandsWithOptions('/genraw Summarize in 5 words', controllerOptions);
    if (result.isAborted) {
        console.warn('aborted:', result.abortReason);
    } else {
        console.info('summary:', result.pipe);
    }
} catch (e) {
    // handleExecutionErrors=false ⇒ thrown here, wrapped with position info
    console.error(`line ${e.line ?? '?'}, col ${e.column ?? '?'}`, e.hint ?? e.message);
}
```

### Anti-pattern — fire-and-forget without error handling

```js
// WRONG: unhandled rejection crashes the caller's flow; default handleExecutionErrors
// is false, so a throwing /command rejects this promise.
executeSlashCommandsWithOptions('/delchat');
```

**Corrected:**

```js
// Destructive command: confirm intent, handle both error channels, await it.
const result = await executeSlashCommandsWithOptions('/delchat', {
    handleParserErrors: true,
    handleExecutionErrors: true,
});
if (result.isError) {
    toastr.error(result.errorMessage); // or your own UI
}
```

Notes: `/delchat` deletes the current chat and has **no undo** (`@DOCS:stscript`,
"Delete messages"). Also note `handleParserErrors`/`handleExecutionErrors` default to
`true`/`false` respectively — the two channels behave differently by design.