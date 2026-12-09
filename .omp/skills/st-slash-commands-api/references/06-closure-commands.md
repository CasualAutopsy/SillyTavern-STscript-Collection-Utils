# Writing Commands That Take Closures

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

A command declares `typeList: [ARGUMENT_TYPE.CLOSURE]` (`'closure'`,
`@ST:public/scripts/slash-commands/SlashCommandArgument.js#L16`) and its handler
receives a **`SlashCommandClosure` instance** as the unnamed value. To run it
(iteratively, with per-iteration variables, break/abort semantics) you must drive it the
way ST core's `/run`, `/while`, `/times` do — the engine does not do it for you.

## `SlashCommandClosure` surface (fields you will touch)

`@ST:public/scripts/slash-commands/SlashCommandClosure.js#L16-L44`

| Field | Type | Notes |
| --- | --- | --- |
| `argumentList` | `SlashCommandNamedArgumentAssignment[]` | **Declared parameters with defaults** (the `{: a=1 b= … :}` part). Bound via `scope.letVariable` at execution start (L258-L281) |
| `providedArgumentList` | `SlashCommandNamedArgumentAssignment[]` | **Call-site overrides**; bound via `scope.setVariable`, values substituted against `scope.parent` (L282-L304). Must be rebuilt per invocation |
| `scope` | `SlashCommandScope` | The closure's own scope; set `scope.parent` to your handler's scope before executing (core does: L4233) |
| `breakController` | `SlashCommandBreakController` | Sticky `isBreak` flag (`@ST:.../SlashCommandBreakController.js#L1-L7`). **Replace with a fresh one before each execution** |
| `executeNow` | `boolean` | `true` for `{: … :}()` immediate closures; when a closure arg has this, the engine pre-executes it to its pipe (L266-L268) |
| `abortController` | `SlashCommandAbortController` | Shared with the parent execution; set when nesting |
| `debugController` | `SlashCommandDebugController` | Propagate `args._debugController` if absent (core: L4236-L4238) |
| `onProgress` | `(done, total) => void` | Propagate for progress reporting |
| `source` | `string` (uuid) | Provenance label; settable |
| `executorList`, `commandCount` | — | Parsed body; `commandCount` includes nested closures |

`SlashCommandNamedArgumentAssignment` is a plain `{start, end, name, value}` object
(`@ST:.../SlashCommandNamedArgumentAssignment.js#L1-L12`); `start`/`end` are source
offsets and may be left unset when constructed manually (ST core's `/run` does exactly
that: `@ST:public/scripts/slash-commands.js#L4241-L4246`).

## Execution mechanics (verified)

- `await closure.execute()` → `Promise<SlashCommandClosureResult>`. It runs on a
  **copy** of the closure+scope so repeated executions don't taint each other
  (`SlashCommandClosure.js#L241-L244`).
- The executor loop stops when `breakController.isBreak` is true
  (`SlashCommandClosure.js#L313`); the result then carries `isBreak: true` and the pipe
  value set by `/break` (`SlashCommandClosure.js#L369`, `#L438`-area break handling).
- Abort between commands yields `isAborted: true`, `abortReason`, `isQuietlyAborted`
  (`SlashCommandClosure.js#L462-L478`).
- Child closures share the parent's `breakController` when passed as arguments
  (`SlashCommandClosure.js#L265, L289`) — one `/break` propagates up.

## The core pattern (source: `/run` callback)

`@ST:public/scripts/slash-commands.js#L4218-L4251` — condensed:

```js
// closure: SlashCommandClosure (direct arg, or fetched from scope by name)
closure.breakController = new SlashCommandBreakController(); // 1. fresh controller
closure.scope.parent = args._scope;                          // 2. link scope (named calls)
if (args._debugController && !closure.debugController) {
    closure.debugController = args._debugController;         // 3. debug propagation
}
while (closure.providedArgumentList.pop());                  // 4. clear old overrides
closure.argumentList.forEach(arg => {                        // 5. bind call-site args
    if (Object.keys(args).includes(arg.name)) {
        const providedArg = new SlashCommandNamedArgumentAssignment();
        providedArg.name = arg.name;
        providedArg.value = args[arg.name];
        closure.providedArgumentList.push(providedArg);
    }
});
const result = await closure.execute();                      // 6. run
return result.pipe;                                          // 7. pipe out
```

Third-party extensions cannot `import` these classes (they are not in `getContext()`);
the ecosystem convention is the sibling **STLibs-Unstable-Context** extension — see
`08-ecosystem.md` and the working example below.

## Example: forEach-style command

### Happy path (single execution)

```js
// Script: /example-apply {: /pass applied :}
// When the closure arrives as THIS command's unnamed argument, the engine has
// already linked closure.scope.parent and closure.breakController to the current
// execution (SlashCommandClosure.js#L571-L572), so a bare execute() works:
callback: async (args, closure) => {
    const result = await closure.execute(); // runs on an internal copy (L241-L244)
    return result.pipe ?? '';               // → "applied"
}
```

### Robust variant — loop with per-iteration args + break/abort branching

Pattern from `SillyTavern-Collection-Tools/src/utils/closures.js` (working code in this
repo, verified against the same engine):

```js
// Classes are NOT in getContext(); fetch them via the unstable-context sibling lib:
const {
    SlashCommandBreakController,
    SlashCommandNamedArgumentAssignment,
} = await getUnstableContext.category('$SlashCommand/Closures');

function scopeBreaker() {
    return new SlashCommandBreakController();
}

// Pad the closure's declared params with default names (e.g. 'item', 'index'),
// appending name-only assignments to argumentList and mirroring them into
// providedArgumentList so the caller can set .value per iteration.
function padArgs(closure, ...names) { /* see src/utils/closures.js */ }

async function forEachHandler(args, closure) {
    const list = ['a', 'b', 'c'];
    let lastPipe = '';
    for (const [index, item] of list.entries()) {
        padArgs(closure, 'item', 'index');
        closure.providedArgumentList[0].value = item;   // iteration variable
        closure.providedArgumentList[1].value = String(index);
        closure.breakController = scopeBreaker();       // FRESH per iteration:
        // isBreak is sticky on the controller; reusing one would end every
        // later iteration immediately (mechanism verified: SlashCommandClosure.js#L313)
        const result = await closure.execute();        // eslint-disable-line no-await-in-loop
        if (result.isAborted) break;                   // /abort fired — stop driving
        if (result.isBreak) { lastPipe = result.pipe ?? ''; break; } // /break value wins
        lastPipe = result.pipe ?? '';
    }
    return lastPipe;
}
```

### Anti-pattern — reusing one break controller across iterations

```js
// WRONG:
closure.breakController = new SlashCommandBreakController();
for (const item of list) {
    // …set providedArgumentList…
    const result = await closure.execute();
    if (result.isBreak) break;
}
// First /break inside the closure sets isBreak=true on the shared controller;
// the engine's while-loop condition (!breakController.isBreak, SlashCommandClosure.js#L313)
// then short-circuits EVERY subsequent execution — iterations 2..N silently no-op.
```

**Corrected:** assign `closure.breakController = new SlashCommandBreakController()`
**inside** the loop, before each `execute()` — exactly what core `/run` does per call
(`@ST:public/scripts/slash-commands.js#L4223, L4235`).

### Anti-pattern — executing a scope-variable closure without linking scope

```js
// WRONG: closure fetched from a scope variable (/:name pattern) keeps whatever
// scope.parent it was stored with; /let-declared variables of the CALLER and
// {{var::}} lookups inside the body then resolve against the wrong chain.
const closure = args._scope.getVariable('myClosure');
await closure.execute();
```

**Corrected:** link it yourself — `closure.scope.parent = args._scope;` before executing,
exactly as core `/run` does for named closures
(`@ST:public/scripts/slash-commands.js#L4231-L4233`). (Closures passed as direct
arguments are already linked by the engine — `SlashCommandClosure.js#L571-L572` — so
this only bites scope-variable and hand-built closures.)