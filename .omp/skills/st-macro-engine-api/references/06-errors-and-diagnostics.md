# Errors, Diagnostics & Failure Semantics

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

There are **no error codes and no thrown-to-caller failures**: the engine never rejects or
throws out of `substituteParams`/`MacroEngine.evaluate`. Every failure mode is (a) logged to
the browser console with a `[Macro]`-prefixed format, and (b) degraded in the output —
usually **raw passthrough** (the `{{…}}` text stays in the result).

## Failure-mode taxonomy (all verified)

| Failure | Logged as | Output effect | Where caught | Cite |
| --- | --- | --- | --- | --- |
| Invalid registration options (bad name, non-function handler, optional-before-required, bad types, bad aliases) | `console.error('[Macro] Registration Error: Failed to register macro "x". The macro will not be available.', …)` | macro **not registered**; `registerMacro` returns `null`, `registerMacroAlias` returns `false` | `registerMacro` try/catch | `@ST:public/scripts/macros/engine/MacroRegistry.js#L220-L227`, `#L282-L289`; `@ST:public/scripts/macros/engine/MacroDiagnostics.js#L137-L140` |
| Name already registered (overwrite) | `console.warn('[Macro] Warning: Macro "x" is already registered and will be overwritten.', …)` | new definition wins | `#registerMacroEntry` | `MacroRegistry.js#L304-L308`; `MacroDiagnostics.js#L126-L129` |
| `displayOverride`/`exampleUsage` without braces | `console.warn('[Macro] Warning: … should include curly braces. Auto-wrapping.', …)` | auto-wrapped `{{…}}` | option building | `MacroRegistry.js#L630-L633`, `#L643-L646` |
| Arity mismatch (`strictArgs: true`) | `MacroRuntimeError` thrown inside `executeMacro` → caught by engine → `console.warn('[Macro] Warning: Macro "x" called with N unnamed arguments but expects …', …)` | **raw `{{…}}` stays in output** | `MacroEngine.#resolveMacro` | `MacroRegistry.js#L405-L422`; `MacroEngine.js#L229-L237` |
| Argument type mismatch (`strictArgs: true`) | `MacroRuntimeError` → `[Macro] Warning: Macro "x" (position N) argument "y" expected type … but got value "…"` | raw passthrough | same | `MacroRegistry.js#L736-L760` |
| Arity/type mismatch (`strictArgs: false`) | `[Macro] Warning:` only | execution **continues** | `executeMacro` | `MacroRegistry.js#L418-L422`, `#L754-L757` |
| Handler throws (non-`MacroRuntimeError`) | `console.error('[Macro] Error: Macro "x" internal execution error.', …)` | raw passthrough | `#resolveMacro` | `MacroEngine.js#L233-L236` |
| Handler calls `context.warn(msg)` | `[Macro] Warning:` with call context | none (handler keeps control) | — | `MacroRegistry.js#L456`; `MacroDiagnostics.js#L105-L108` |
| `postProcess` (caller's `postProcessFn`) throws | `[Macro] Error: Macro "x" postProcess function failed.` | un-post-processed result used | `#resolveMacro` | `MacroEngine.js#L223-L228` |
| Unknown macro name | **not logged** | raw `{{name}}` stays (nested macros inside it are still resolved) | `#resolveMacro` | `MacroEngine.js#L216-L218` |
| Lexing / parsing errors | `console.warn('[Macro] Warning:', …)` with `line`/`column`/`length` per issue | evaluation **continues** on what parsed | `MacroEngine.evaluate` | `MacroEngine.js#L127-L133`; `MacroDiagnostics.js#L157-L199` |
| Parser produced no valid CST | `[Macro] Error: Macro parser produced an invalid CST. Returning original input.` | **entire input returned unchanged** | `evaluate` | `MacroEngine.js#L135-L139` |
| CST walk throws | `[Macro] Error: Macro evaluation failed. Returning original input.` | entire input unchanged | `evaluate` | `MacroEngine.js#L151-L154` |
| Env provider throws | `[Macro] Error: MacroEnvBuilder: Provider error` | provider skipped; evaluation continues | `buildFromRawEnv` | `@ST:public/scripts/macros/engine/MacroEnvBuilder.js#L165-L172` |
| Dynamic macro value invalid (number/boolean/wrong shape) or its options fail to build | `[Macro] Warning:` | falls back to registered macro of same name, or raw passthrough | `#resolveMacro` | `MacroEngine.js#L195-L212` |

## `MacroRuntimeError` shape

Created only by `createMacroRuntimeError` (`@ST:public/scripts/macros/engine/MacroDiagnostics.js#L79-L96`):

```js
error.name === 'MacroRuntimeError'
error.isMacroRuntimeError === true   // classification tag used by the engine
error.macroName                     // inferred from call/def
error.macroRange                    // { startOffset, endOffset } | null
error.macroCall                     // attached when available
error.macroDefinition               // attached when available
```

The engine distinguishes it from internal errors by `error.name === 'MacroRuntimeError' ||
error.isMacroRuntimeError` (`MacroEngine.js#L230`) — runtime errors (bad usage in text) are
warnings; everything else is an internal error. Both end in raw passthrough.

## Console log formats

All macro logs go through `MacroDiagnostics.js` with a payload built by
`buildMacroPayload({ call, def, macroName, error })` (`#L206`; used by `#L105-L149`):

- `[Macro] Warning: <message> <payload>` — `logMacroRuntimeWarning`, `logMacroRegisterWarning`, `logMacroSyntaxWarning`
- `[Macro] Error: <message> <payload>` — `logMacroInternalError`, `logMacroGeneralError`
- `[Macro] Registration Error: <message> <payload>` — `logMacroRegisterError`

Debug filter: search the browser console for `[Macro]`. Legacy engine logs differently
(`Macro content can't be replaced: <regex> in <content>`, `@ST:public/scripts/macros.js#L710`)
and `[DEPRECATED] MacrosParser.…` (`#L64-L66`).

## Onboarding popup (flag-off detection)

When the legacy path detects new-engine-only syntax (`{{if`, `{{/`, flags `[!?~#/]`,
`.var`/`$var`, nesting, `{{greeting}}`) and the flag is off, a **one-time** confirm popup
offers to enable the engine; the dismissal/acceptance is persisted in
`accountStorage` under `slash_command_experimental_engine_warning_shown`
(`@ST:public/script.js#L2852-L2865`; popup `@ST:public/scripts/macros/engine/MacroDiagnostics.js#L33-L68`;
popup links the official macro docs at `#L58`). Mutex-guarded so parallel calls show it once
(`#L33`, `#L42`).

## Practical consequences for extension authors

1. **Raw passthrough leaks into prompts.** A failing macro leaves `{{name::…}}` visible in
   generated prompts/messages. Treat console `[Macro]` warnings as prompt-corruption bugs.
2. **Never throw from handlers for bad user input** — use `context.warn()` + fallback
   value; a throw downgrades to an internal error *and* raw passthrough.
3. **Registration is silent-ish.** `macros.register` returns `null` on failure — check it
   if your extension depends on the macro existing.
4. **Unknown macros are not errors.** Typos in macro names produce no log at all; verify
   against `MacroRegistry.getMacro(name)` or `/? macros`.

## Example triad

### Happy path — handler that degrades gracefully

```js
macros.register('myext-roll', {
    unnamedArgs: [{ name: 'sides', type: 'integer' }],
    description: 'Rolls 1..sides.',
    handler: ({ unnamedArgs: [sides], warn }) => {
        const n = Number(sides);
        if (!Number.isInteger(n) || n < 1) {
            warn(`Invalid sides value: "${sides}"`);   // [Macro] Warning, macro still resolves
            return '';
        }
        return String(1 + Math.floor(Math.random() * n));
    },
});
```

### Robust variant — external data with fallback + registration check

```js
const def = macros.register('myext-status', {
    description: 'Extension status line.',
    handler: ({ env, normalize }) => {
        // env.extra is the provider scratch space; missing data must not throw
        const status = env.extra?.myStatus;
        if (status === undefined) return 'unknown';
        return normalize(status);   // guarantees string output
    },
});
if (!def) {
    // registration failed — surface it once, don't retry in a loop
    console.error('[MyExt] status macro registration failed; prompts will show {{myext-status}} raw');
}
```

### Anti-pattern → correction

```js
// ✗ ANTI-PATTERNS:
macros.register('bad', {
    handler: ({ unnamedArgs: [x] }) => JSON.parse(x).value,
    // 1. JSON.parse throws on any malformed input → internal error →
    //    raw {{bad::…}} leaks into the user's prompt
});
macros.register('bad2', { handler: () => undefined });
// 2. "silently returns nothing" — normalize maps undefined → '', but callers
//    can't distinguish '' from a real empty result; no warn() trail either
```

```js
// ✓ CORRECTED:
macros.register('good', {
    handler: ({ unnamedArgs: [x], warn }) => {
        let parsed;
        try { parsed = JSON.parse(x); } catch {
            warn(`myext-good received non-JSON argument: "${x}"`);
            return '';
        }
        return String(parsed?.value ?? '');
    },
});
```

(Note: `try/catch` around *external* parsing is the exception to this repo family's
no-try/catch handler convention — the engine catches handler throws anyway, but converting
them to `warn()` + fallback keeps the macro resolvable and the console clean.)