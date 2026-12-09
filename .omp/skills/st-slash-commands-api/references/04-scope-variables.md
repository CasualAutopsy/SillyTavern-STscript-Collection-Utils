# Scope & Variables

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

Inside a command handler, `args._scope` is a `SlashCommandScope`
(`@ST:public/scripts/slash-commands/SlashCommand.js#L11`).

## `SlashCommandScope` API

`@ST:public/scripts/slash-commands/SlashCommandScope.js#L4-L109`

| Member | Signature / type | Behavior |
| --- | --- | --- |
| `pipe` | `get/set string` | Falls back to `parent.pipe` when unset on this scope (L19-L25). This is the STscript data pipe |
| `parent` | `SlashCommandScope` | Scope chain root; set by the engine before execution (`slash-commands.js#L7007`) |
| `variableNames` | `string[]` | Names declared **in this scope** (L5) |
| `variables` | `Record<string, string \| SlashCommandClosure>` | This scope's storage (L11) |
| `macros` | `Record<string, string \| SlashCommandClosure>` | Custom scope macros (L13) |
| `allVariableNames` | getter | Own + ancestors' names, de-duplicated, nearest-first (L6-L9) |
| `macroList` | getter | `[{key, value}]` own + ancestors (L14-L17) |
| `getCopy()` | `() => SlashCommandScope` | Shallow copy of variables/macros/pipe, **same parent** (L32-L39). Used by `closure.execute()` |
| `setMacro(key, value, overwrite = true)` | | Writes `macros[key]`; skips if exists and `!overwrite` (L42-L46) |
| `existsVariableInScope(key)` | | Own scope only (L49-L51) |
| `existsVariable(key)` | | Own or any ancestor (L52-L54) |
| `letVariable(key, value = undefined)` | | Declares in **this** scope; throws `SlashCommandScopeVariableExistsError` (`Variable named "<key>" already exists.`) if already declared here (L55-L58). This is what closure argument defaults (`{: a=1 :}`) use |
| `setVariable(key, value, index = null, type = null)` | | Walks up the chain to the declaring scope; with `index`, JSON-parses the stored value and assigns `v[index]` (numeric index or string key), re-stringifies; throws `SlashCommandScopeVariableNotFoundError` if nowhere declared (L59-L85) |
| `getVariable(key, index = null)` | | Walks up the chain; with `index`, JSON-parses then indexes (objects re-stringified); **without index, numeric coercion**: returns `Number(value)` when the value is non-empty and fully numeric, else the string (or `''`) (L86-L108) |

⚠️ Numeric coercion (L101): a fully-numeric stored string becomes a `Number` —
`getVariable('007')` returns `7`, `getVariable('abc')` returns `'abc'`.
Always `String(...)` when you need text.

## Variable tiers (STscript level)

| Tier | Storage | Commands | Macros | Lifetime |
| --- | --- | --- | --- | --- |
| **Scope** | In-memory scope chain | `/let x`, `/var x [value]`, `/:name` | `{{var::x}}` | One script execution / closure call (`@DOCS:stscript` §Scopes) |
| **Local** | Current chat's metadata | `/getvar`, `/setvar`, `/addvar`, `/incvar`, `/decvar`, `/flushvar` | `{{getvar::x}}`, `{{setvar::x::v}}`, `{{addvar::x::v}}`, `{{incvar::x}}`, `{{decvar::x}}` | Persists across the chat (`@DOCS:stscript` §Variables) |
| **Global** | `settings.json` | `/getglobalvar`, `/setglobalvar`, `/addglobalvar`, `/incglobalvar`, `/decglobalvar`, `/flushglobalvar` | same names without `local` | Persists app-wide (`@DOCS:stscript` §Variables) |

Documented semantics (`@DOCS:stscript` §Variables, §Arrays and objects):

- Undefined variable defaults: empty string, or zero when first used by `/addvar`,
  `/incvar`, `/decvar`.
- `/addvar`: numeric addition when both sides parse as numbers, else string concatenation;
  also pushes onto array-typed variables.
- Name collisions: **local takes priority over global**.
- `index=number/string` named argument on `/getvar`/`/setvar` (+ global counterparts):
  zero-based array index or object key; numeric index on a nonexistent variable creates
  `[]`, string index creates `{}`.
- All variable **commands** write their result to the pipe; variable **macros** only
  return values for get/inc/dec — `set`/`add` macros expand to empty string.

## Resolution order in code

`resolveVariable(name, scope = null)` (`@ST:public/scripts/variables.js#L218-L232`):

```
scope chain (existsVariable → getVariable)
  → local variable (existsLocalVariable → getLocalVariable)
  → global variable (existsGlobalVariable → getGlobalVariable)
  → fallback: the name string itself
```

Storage helpers (`@ST:public/scripts/variables.js`): `getLocalVariable(name, args)` L22,
`setLocalVariable(name, value, args)` L48, `getGlobalVariable` L83, `setGlobalVariable`
L105, `addLocalVariable(name, value)` L136, `addGlobalVariable` L166,
`incrementLocalVariable`/`incrementGlobalVariable` L196/L200,
`decrementLocalVariable`/`decrementGlobalVariable` L204/L208,
`registerVariableCommands()` L902 (registers all `/…var` commands; called at init).
These are module-internal — **not** in `getContext()`; from an extension use the STscript
commands via `executeSlashCommandsWithOptions` or `args._scope` for scope vars.

## Examples

### Happy path — read/write scope variables inside a handler

```js
// Command: /example-remember (text) — stores text in a scope variable, echoes it back.
callback: async (args, val) => {
    const scope = args._scope;
    scope.letVariable('remembered', val);   // declare in current scope
    return scope.getVariable('remembered'); // → pipe
}
```

STscript side: `/example-remember hello | /echo got: {{var::remembered}}` → `got: hello`.

### Robust variant — read-through with fallback, no throws

```js
callback: async (args, val) => {
    const scope = args._scope;
    // existsVariable walks scope → parents; getVariable would throw if absent
    const prev = scope.existsVariable('counter') ? String(scope.getVariable('counter')) : '0';
    const next = String(Number(prev) + 1); // numeric coercion guard: always String()
    scope.setVariable('counter', next);    // must already exist somewhere up-chain
    return next;
}
```

### Anti-pattern — assuming `getVariable` returns a string

```js
// WRONG: getVariable coerces fully-numeric strings to Number (SlashCommandScope.js#L101)
const name = args._scope.getVariable('zip'); // '01234' → 1234 (leading zero lost!)
if (name === '01234') { /* never true */ }
```

**Corrected:**

```js
const name = String(args._scope.getVariable('zip') ?? '');
```

### Anti-pattern — `letVariable` collides within one execution

```js
// WRONG: two calls share ONE scope during a single script execution:
//   /example-remember a | /example-remember b
// The second call's scope.letVariable('remembered', ...) throws
// SlashCommandScopeVariableExistsError ("Variable named \"remembered\" already exists.")
// because letVariable refuses redeclaration in the same scope
// (SlashCommandScope.js#L55-L58).
```

**Corrected:**

```js
callback: async (args, val) => {
    const scope = args._scope;
    if (scope.existsVariableInScope('remembered')) {
        scope.setVariable('remembered', val); // update existing
    } else {
        scope.letVariable('remembered', val); // declare
    }
    return scope.getVariable('remembered');
}
```

Note: separate executions of the same closure do NOT collide — `closure.execute()` runs
on a scope copy (`SlashCommandClosure.js#L241-L244`), so `/times 3 {:/example-remember x:}`
is safe. Collisions happen only between commands sharing one scope (one script/closure
execution).