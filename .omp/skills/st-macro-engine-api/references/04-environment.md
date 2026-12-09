# Environment, Substitution & Execution Context

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

## `substituteParams(content, options)` — the main entry point

`@ST:public/script.js#L2968-L3018`; exposed to extensions as `getContext().substituteParams`
(`@ST:public/scripts/st-context.js#L188-L189`). Returns the resolved string; empty/undefined
input → `''`; non-string input is coerced with a console warning (`#L2985-L2990`).

| Option | Type | Default | Effect | Cite |
| --- | --- | --- | --- | --- |
| `name1Override` | `string` | global `name1` | `{{user}}` value | `#L2975`, `@ST:public/scripts/macros/engine/MacroEnvBuilder.js#L133` |
| `name2Override` | `string` | global `name2` | `{{char}}` value | `#L2976`, `MacroEnvBuilder.js#L134` |
| `original` | `string` | none | one-shot `{{original}}` value (second use returns `''`) | `#L2977`, `MacroEnvBuilder.js#L144-L151` |
| `groupOverride` | `string` | group members | `{{group}}` value | `#L2978`, `MacroEnvBuilder.js#L135-L137`, `#L189-L211` |
| `replaceCharacterCard` | `boolean` | `true` | populate `env.character.*` from the active card | `#L2979`, `MacroEnvBuilder.js#L96-L130` |
| `dynamicMacros` | `Record<string, DynamicMacroValue>` | `{}` | per-call macros shadowing registered ones (`references/02-registration.md`) | `#L2980`, `MacroEnvBuilder.js#L154-L160` |
| `postProcessFn` | `(x: string) => string` | identity | applied to **each macro result** before insertion | `#L2981`, `MacroEnvBuilder.js#L152`, applied `@ST:public/scripts/macros/engine/MacroEngine.js#L223-L228` |

Routing (`#L2992-L3002`): a non-object second argument (legacy positional signature
`substituteParams(content, name1, name2, original, group, replaceCharacterCard,
additionalMacro, postProcessFn)`) reroutes to `substituteParamsLegacy` (`#L2834-L2964`),
which also handles the flag-off path. `substituteParamsExtended(content, additionalMacro,
postProcessFn)` is a **deprecated** wrapper (`#L2812-L2820`).

Real call-site example (prompt manager, group chat):
`substituteParams(prompt.content, { original, groupOverride: groupMembers.join(', ') })`
(`@ST:public/scripts/PromptManager.js#L1282-L1283`).

## `MacroEnv` — what handlers receive

Typedefs only module: `@ST:public/scripts/macros/engine/MacroEnv.types.js` (importable for
types without runtime deps, `#L1-L8`).

```ts
MacroEnv = {
    content: string,            // FULL original input document (#L58)
    contentHash: number,        // hash of content — used by {{pick}} seeding (#L59)
    names: {                    // MacroEnvNames (#L20-L27)
        user: string, char: string, group: string,
        groupNotMuted: string, notChar: string,
    },
    character: {                // MacroEnvCharacter (#L29-L43) — LAZY getters, only when
        description?, personality?, scenario?, persona?, charPrompt?, charInstruction?,
        mesExamplesRaw?, charDepthPrompt?, creatorNotes?, version?, firstMessage?,
        alternateGreetings?: string[],
    },
    system: { model: string },  // MacroEnvSystem (#L45-L48)
    functions: {                // MacroEnvFunctions (#L50-L54)
        original?: () => string,     // one-shot; absent unless `original` option given
        postProcess: (text: string) => string,
    },
    dynamicMacros: Record<string, DynamicMacroValue>, // lowercased keys (#L64)
    extra: Record<string, unknown>,                   // provider scratch space (#L65)
}
```

Built by `MacroEnvBuilder.buildFromRawEnv(ctx)` (`@ST:public/scripts/macros/engine/MacroEnvBuilder.js#L81-L175`):
character fields become lazy getters over `getCharacterCardFieldsLazy()` (`#L96-L130`),
names resolve overrides → globals → group logic (`#L132-L137`), `system.model` from
`getGeneratingModel()` (`#L140`), `original` is one-shot (`#L144-L151`), dynamic macro keys
lowercased (`#L154-L160`).

**Env providers** (extension seam): `macros.envBuilder.registerProvider(fn, order)` —
`fn(env, ctx)` mutates/augments the env before evaluation; provider errors are caught and
logged, never break evaluation (`MacroEnvBuilder.js#L59-L72`, `#L162-L172`). Ordering
buckets `env_provider_order`: `EARLIEST 0, EARLY 10, NORMAL 50, LATE 90, LATEST 100`
(`#L36-L42`). Use `env.extra` for your own data; do not mutate `names`/`character`
(core macros read them directly).

## `MacroExecutionContext` — what handlers receive

Typedef `@ST:public/scripts/macros/engine/MacroRegistry.js#L105-L130`; constructed in
`executeMacro` `#L435-L457`:

| Field | Type | Meaning | Cite |
| --- | --- | --- | --- |
| `name` | `string` | Resolved macro name (alias entries carry the alias name) | `#L106`, `#L437` |
| `args` | `string[]` | All unnamed args; **raw text** when `delayArgResolution` | `#L107` |
| `unnamedArgs` | `string[]` | Positional args up to `maxArgs` | `#L108`, `#L425-L426` |
| `list` | `string[] \| null` | Tail args after positional slots; `null` if no list | `#L109`, `#L427` |
| `namedArgs` | `null` | **Always `null`** — reserved for future support | `#L110`, `#L433` |
| `flags` | `MacroFlags` | Parsed invocation flags (`preserveWhitespace`, `closingBlock`, …) | `#L111` |
| `isScoped` | `boolean` | Invoked with opening+closing tags | `#L112` |
| `raw` | `string` | Inner content, nested macros resolved | `#L113` |
| `rawOriginal` | `string` | Original full macro text incl. braces | `#L114` |
| `rawArgs` | `string[]` | Original args, **always unresolved** | `#L115` |
| `env` | `MacroEnv` | The environment above | `#L116` |
| `cstNode` | `CstNode` | Chevrotain node for this macro | `#L117` |
| `range` | `{startOffset, endOffset}` | Position in the current evaluation text | `#L118` |
| `globalOffset` | `number` | Position in the **original top-level document** — use for deterministic seeding (`{{pick}}`) | `#L119-L121` |
| `normalize` | `(value) => string` | Result normalizer (below) | `#L122`, `#L451` |
| `trimContent` | `(content, {trimIndent?}) => string` | Scoped-content trim/dedent | `#L123`, `#L452` |
| `resolve` | `(text, {offsetDelta?}) => string` | Evaluate macros in text with the same env; preserves caller's `globalOffset` unless `offsetDelta` added | `#L124-L127`, `#L453-L455` |
| `warn` | `(message, error?) => void` | Logs `[Macro] Warning:` with call context | `#L128-L129`, `#L456` |

## Result handling (verified)

1. Whatever the handler returns goes through `normalizeMacroResult`
   (`MacroRegistry.js#L459-L460`): `null`/`undefined` → `''`; `Date` → `toISOString()`;
   objects/arrays → `JSON.stringify` (fallback `String`); everything else → `String`
   (`@ST:public/scripts/macros/engine/MacroEngine.js#L332-L348`). **Handlers never need to
   stringify — but `returnType` metadata is not enforced.**
2. The normalized result then passes through `env.functions.postProcess` (the caller's
   `postProcessFn`); if that throws, an internal error is logged and the un-post-processed
   result is used (`MacroEngine.js#L223-L228`).
3. Engine-level post-processors then run over the whole document (unescape `\{`/`\}`,
   legacy `{{trim}}` removal, stray `{{else}}` marker cleanup) —
   `MacroEngine.js#L299-L323`, `#L262-L268`.

`resolve()` re-enters `MacroEngine.evaluate` with `contextOffset = call.globalOffset +
offsetDelta` (`MacroRegistry.js#L453-L455`), so nested `{{pick}}` inside a `resolve()` call
stays position-deterministic unless you deliberately shift it.

`trimContent(content, { trimIndent = true })` trims, then removes the first non-empty
line's indentation from all lines (`MacroEngine.js#L350-L413`).

## Pre/post-processors (engine level)

`macros.engine.addPreProcessor(handler, { priority = 100, source })` /
`addPostProcessor(...)` / `removePreProcessor(handler)` / `removePostProcessor(handler)`
(`@ST:public/scripts/macros/engine/MacroEngine.js#L50-L104`). `MacroProcessor` is
`(text: string, env: MacroEnv) => string` (`#L12-L19`); lower priority runs earlier;
**priorities 0–50 are reserved for core** (`#L274`, `#L300`). Core pre-processors rewrite
legacy time syntax and `<USER>`-style markers (`#L273-L294`); core post-processors unescape
braces, strip `{{trim}}`, clean `ELSE_MARKER` (`#L299-L323`).

## Known edge case (verified in source)

`{{original}}`'s handler calls `env.functions.original()` unconditionally
(`@ST:public/scripts/macros/definitions/env-macros.js#L187-L196`), but `functions.original`
only exists when the `original` option was a string (`MacroEnvBuilder.js#L144-L151`).
Substituting `{{original}}` without that option therefore throws a `TypeError` inside the
handler → caught by the engine as an internal error → the raw `{{original}}` stays in the
output (`MacroEngine.js#L229-L237`). Not a crash, but expect raw passthrough.

## Example triad

### Happy path — one-shot substitution with dynamic macros

```js
const ctx = SillyTavern.getContext();

const out = ctx.substituteParams('Player {{user}} plays as {{hero}}.', {
    dynamicMacros: {
        hero: {
            category: 'dynamic',
            description: 'Per-call macro',
            handler: () => ctx.variables.local.get('chosen_hero') ?? 'Nobody',
        },
    },
});
// → "Player Cas plays as Somebody." (values resolved at call time)
```

Dynamic-macro option objects are built with the same `buildMacroDefFromOptions` pipeline as
registered macros (`@ST:public/scripts/macros/engine/MacroEngine.js#L186-L198`).

### Robust variant — overrides, no card fields, custom post-processing

```js
const ctx = SillyTavern.getContext();

const text = ctx.substituteParams(template, {
    name1Override: 'Test User',        // don't depend on global persona state
    replaceCharacterCard: false,       // skip lazy card-field getters entirely
    dynamicMacros: { counter: () => String(count) },
    postProcessFn: (x) => x.replace(/\s+/g, ' ').trim(), // applied per macro result
});
```

`postProcessFn` runs per macro result and its failure degrades gracefully
(`MacroEngine.js#L223-L228`). For whole-document transformations use an engine
post-processor instead (`MacroEngine.js#L86-L89`).

### Anti-pattern → correction

```js
// ✗ ANTI-PATTERNS:
ctx.macros.register('bad', {
    handler: ({ namedArgs }) => namedArgs.foo,   // namedArgs is ALWAYS null → TypeError
});                                               // → raw {{bad}} leaks into prompts
ctx.macros.register('bad2', {
    returnType: 'integer',
    handler: () => 3.14,                          // returnType is metadata only;
});                                               // 3.14 passes through unvalidated
const env = ctx.macros.envBuilder.buildFromRawEnv({ content: 'x' });
env.names.user = 'HACK';                          // pointless: env is rebuilt per
                                                   // substitution, and evaluate() freezes
                                                   // a shallow copy (MacroEngine.js#L121)
```

```js
// ✓ CORRECTED:
ctx.macros.register('good', {
    handler: ({ unnamedArgs: [key] }) => String(store[key] ?? ''), // positional args only
});
ctx.macros.register('good2', {
    returnType: 'integer',                        // still just docs metadata —
    handler: () => normalizeInt(value),           // enforce in the handler yourself
});
ctx.macros.envBuilder.registerProvider((env) => { // the sanctioned extension seam
    env.extra.myData = compute();                 // scratch space, not core fields
});                                              // second arg (order) defaults to NORMAL
```