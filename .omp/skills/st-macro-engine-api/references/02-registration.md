# Macro Registration API

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

## Entry points

| Call | Returns | Cite |
| --- | --- | --- |
| `macros.register(name, options)` | `MacroDefinition \| null` (null = registration failed, error logged) | `@ST:public/scripts/macros/macro-system.js#L58`; impl `@ST:public/scripts/macros/engine/MacroRegistry.js#L198-L228` |
| `macros.registerAlias(targetName, aliasName, { visible })` | `boolean` | `@ST:public/scripts/macros/macro-system.js#L59`; impl `@ST:public/scripts/macros/engine/MacroRegistry.js#L241-L290` |
| `macros.registry.unregisterMacro(name)` | `boolean` (true if removed); **throws** on empty/non-string name | `@ST:public/scripts/macros/engine/MacroRegistry.js#L327-L331` |
| `macros.registry.hasMacro(name)` / `getMacro(name)` | `boolean` / `MacroDefinition \| undefined` | `#L339-L343` / `#L351-L355` |
| `macros.registry.getPrimaryMacro(name)` | Primary definition (resolves aliases) | `#L364-L368` |
| `macros.registry.getAllMacros({ excludeAliases, excludeHiddenAliases })` | `MacroDefinition[]` | `#L378-L386` |

All singletons (`MacroRegistry`, `MacroEngine`, …) are exported as instance objects;
`MacroRegistry.instance` is the lazy getter (`@ST:public/scripts/macros/engine/MacroRegistry.js#L172-L177`).

## Name rules (verified)

- Identifier pattern: `/^[a-zA-Z][\w-_]*$/` — must start with a letter, then word chars
  (letters/digits/underscore) or hyphens (`@ST:public/scripts/macros/engine/MacroLexer.js#L17`;
  enforced in `@ST:public/scripts/macros/engine/MacroRegistry.js#L487`, `#L693-L697`).
- Special case: the literal name `'//'` (comment macro) is allowed (`#L695`).
- **Never** include braces in the name — `{{myMacro}}` is invalid; use `myMacro`.
- Names are stored **case-insensitively**: every lookup lowercases the key
  (`#L302`, `#L318`, `#L342`, `#L354`). `{{User}}` === `{{user}}` (`@DOCS:macros`).
- Re-registering an existing name **overwrites** it and logs
  `[Macro] Warning: Macro "x" is already registered and will be overwritten.`
  (`#L304-L308`). Deliberate overrides are allowed (legacy bridge relies on this,
  `@ST:public/scripts/macros.js#L86-L89`).
- Source attribution (extension name / third-party) is auto-detected from the call stack —
  callers never pass it (`@ST:public/scripts/macros/engine/MacroRegistry.js#L796-L829`).

## `MacroDefinitionOptions` — full field reference

Typedef: `@ST:public/scripts/macros/engine/MacroRegistry.js#L63-L76`; validation/defaults:
`buildMacroDefFromOptions` `#L484-L680`.

| Field | Type | Default | Notes (validated behavior) |
| --- | --- | --- | --- |
| `handler` | `(context: MacroExecutionContext) => any` | **required** | Must be a function or registration throws (`#L505`). Return value goes through `normalize` (`references/04-environment.md`). |
| `aliases` | `MacroAliasDef[]` | none | `[{ alias, visible? }]`; each alias must be a valid identifier, ≠ name (case-insensitive), `visible` defaults `true` (`#L79-L82`, `#L509-L520`). |
| `category` | `MacroCategory \| string` | `'uncategorized'` | Enum values: `utility`, `random`, `names`, `character`, `chat`, `time`, `variable`, `prompts`, `state`, `misc`, `uncategorized` (`#L19-L42`). Custom strings allowed (`#L522-L526`). Grouping for docs/autocomplete. |
| `unnamedArgs` | `number \| MacroUnnamedArgDef[]` | `0` | Number → that many **required** string args, auto-named `arg1…argN` (`#L566-L577`). Array → per-arg defs; **optional args must form a contiguous suffix** or registration throws (`#L539-L541`). |
| `list` | `boolean \| MacroListSpec` | none | `true` → `{ min: 0, max: null }`; object → `{ min, max? }`, `max ≥ min` enforced (`#L583-L596`). List args come **after** positional slots (`#L427`, `#L67`). |
| `strictArgs` | `boolean` | `true` | `true`: arity/type violations throw `MacroRuntimeError` (caught by engine → macro stays raw). `false`: warn + continue (`#L418-L422`, `#L754-L757`). |
| `description` | `string` | `'<no description>'` | Docs/autocomplete text (`#L604-L608`). |
| `returns` | `string` | `null` | Description of the return value; empty string becomes `'<empty string>'` (`#L610-L614`). |
| `returnType` | `MacroValueType \| MacroValueType[]` | `'string'` | Only `string`/`integer`/`number`/`boolean` (`#L51-L60`, `#L616-L624`). Metadata only — **not** enforced on handler output. |
| `displayOverride` | `string` | auto | Signature shown in docs; must start with `{{` or gets auto-wrapped + warning (`#L626-L634`). |
| `exampleUsage` | `string \| string[]` | `[]` | Same auto-wrap rule (`#L636-L649`). |
| `delayArgResolution` | `boolean` | `false` | `true`: `args`/`unnamedArgs` contain **raw unresolved text**; handler must call `context.resolve()`. "Use sparingly — only for control-flow macros like `{{if}}`" (`#L74`, used by `{{if}}` at `@ST:public/scripts/macros/definitions/core-macros.js#L158-L159`). |

`MacroUnnamedArgDef` (`#L85-L92`): `{ name, optional?, defaultValue?, type?, sampleValue?, description? }`;
`type` ∈ `string|integer|number|boolean` or array thereof; `defaultValue` is docs-only
("ONLY meaningful when optional is true"). Type checks at execution: `integer` = `/^-?\d+$/`,
`number` = finite `Number()`, `boolean` = `isTrueBoolean`/`isFalseBoolean` accepts
(`#L769-L788`; false-set = `off`/`false`/`0`, `@ST:public/scripts/utils.js#L1036-L1038`).

## Registration failure semantics (no exceptions escape)

`registerMacro` wraps everything in try/catch: on any validation error it logs
`[Macro] Registration Error: Failed to register macro "x". The macro will not be available.`
and **returns `null`** (`@ST:public/scripts/macros/engine/MacroRegistry.js#L220-L227`;
`@ST:public/scripts/macros/engine/MacroDiagnostics.js#L137-L140`). `registerMacroAlias`
returns `false` on failure (`#L282-L289`). Check the return value if registration success
matters. Confirmed by e2e test (`@ST:tests/frontend/MacroRegistry.e2e.js#L44-L60`).

## Dynamic macros (per-call, no registry pollution)

`substituteParams(content, { dynamicMacros })` accepts
`Record<string, DynamicMacroValue>` where a value is (`@ST:public/scripts/macros/engine/MacroEnv.types.js#L12-L18`):

1. `string` — direct value, no args allowed;
2. `function` — legacy-style handler, no args;
3. `MacroDefinitionOptions` object (must have `handler`) — full definition, built via
   `buildMacroDefFromOptions` (`@ST:public/scripts/macros/engine/MacroEngine.js#L186-L198`).

Resolution order: **dynamic macros shadow registered macros of the same name**
(`Object.hasOwn(env.dynamicMacros, nameLower)` checked first, `#L178`; registered lookup
only as fallback `#L216`). Keys are lowercased on env build
(`@ST:public/scripts/macros/engine/MacroEnvBuilder.js#L154-L160`). `number`/`boolean`
values are unsupported → warning + fallback (`MacroEngine.js#L199-L203`). Invalid option
objects → warning + fall through to registered macro (`#L195-L198`).

STscript uses this exact mechanism for `{{pipe}}`, `{{var::…}}` and custom scope macros
(`references/07-integration.md`).

## Legacy bridge (deprecated path)

`MacrosParser.registerMacro(key, value, description)` (`@ST:public/scripts/macros.js#L183-L219`)
logs a `[DEPRECATED]` warning and, when the flag is on, bridges into the new registry as a
**0-arg** macro with `category: 'legacy'` (`#L81-L117`): functions are called with a
`uuidv4()` nonce, thrown errors become `''` with a console warning. `getContext().registerMacro`
is this deprecated method (`@ST:public/scripts/st-context.js#L204-L205`). New code must use
`macros.register`.

## Real-world registration patterns (shipped code)

**Core-script pattern** — plain registration at module scope with i18n'd description
(`@ST:public/scripts/reasoning.js#L1195-L1212`):

```js
import { macros, MacroCategory } from './macros/macro-system.js';

macros.register('reasoningPrefix', {
    category: MacroCategory.PROMPTS,
    description: t`The prefix string used before reasoning blocks`,
    handler: () => power_user.reasoning.prefix,
});
```

**Extension pattern, dual-engine** — the memory extension registers `{{summary}}` only
through the new engine when the flag is on, else through the legacy parser
(`@ST:public/scripts/extensions/memory/index.js#L1119-L1130`; same shape in
`@ST:public/scripts/extensions/stable-diffusion/index.js#L5977-L5997` for
`{{charPrefix}}`/`{{charNegativePrefix}}`). Use this pattern if your extension must work
with the flag off.

## Example triad

### Happy path — a scoped, typed macro with metadata

```js
// Extensions reach the engine through the context; no internal imports needed.
const { macros, category, valueType } = SillyTavern.getContext().macros;

const def = macros.register('greet', {
    category: category.UTILITY,
    unnamedArgs: [
        { name: 'name', type: valueType.STRING, description: 'Who to greet.' },
        { name: 'language', optional: true, defaultValue: 'en', type: valueType.STRING },
    ],
    description: 'Returns a greeting for the given name.',
    returns: 'A greeting string.',
    returnType: valueType.STRING,
    exampleUsage: '{{greet::Alice}}',
    handler: ({ unnamedArgs: [name, language] }) =>
        language === 'fr' ? `Bonjour, ${name} !` : `Hello, ${name}!`,
});
if (!def) console.error('greet macro registration failed'); // null = failed, see above
```

Usage in any macro field: `{{greet::Bob}}` → `Hello, Bob!`; `{{greet::Bob::fr}}` → French.

(`macros.category` / `macros.valueType` are the re-exported enums,
`@ST:public/scripts/macros/macro-system.js#L53-L55`; plain strings like `'utility'` /
`'string'` are equally valid — validation accepts any of the four type strings,
`@ST:public/scripts/macros/engine/MacroRegistry.js#L554-L558`.)

### Robust variant — validate input, warn instead of throwing, clean up on disable

```js
const ctx = SillyTavern.getContext();
const MACRO_NAME = 'myext-counter-read';

function registerMyMacro() {
    ctx.macros.register(MACRO_NAME, {
        category: 'my-extension',
        unnamedArgs: [{ name: 'key', type: 'string' }],
        strictArgs: true,
        description: 'Reads a counter maintained by this extension.',
        returns: 'Counter value as string, or "0".',
        returnType: 'string',
        handler: ({ unnamedArgs: [key], env, warn, normalize }) => {
            if (!key) {
                warn('Counter key missing; returning 0.'); // logs [Macro] Warning with call context
                return '0';
            }
            return normalize(ctx.variables.local.get(`counter_${key}`) ?? 0);
        },
    });
}

function unregisterMyMacro() {
    ctx.macros.registry.unregisterMacro(MACRO_NAME); // boolean; throws only on empty name
}

// Extension lifecycle (manifest loading_order + dispose):
registerMyMacro();
// on extension disable/unload: unregisterMyMacro();
```

Notes: handlers should not throw for bad *user input* — `warn()` + a sensible fallback
keeps the macro resolvable (a throw leaves the raw `{{…}}` in the prompt, see
`06-errors-and-diagnostics.md`). `normalize` guarantees a string result
(`@ST:public/scripts/macros/engine/MacroEngine.js#L332-L348`).

### Anti-pattern → correction

```js
// ✗ ANTI-PATTERNS (all verified against source behavior):
SillyTavern.getContext().registerMacro('{{myMacro}}', () => 'x');
// 1. deprecated API (logs [DEPRECATED], st-context.js#L204-L207)
// 2. braces in the name → identifier validation fails → silently null

ctx.macros.register('myMacro', {
    unnamedArgs: [
        { name: 'opt', optional: true },
        { name: 'req' },                    // required AFTER optional → registration THROWS
    ],
    handler: ({ namedArgs }) => namedArgs.foo, // namedArgs is always null → TypeError
});
```

```js
// ✓ CORRECTED:
ctx.macros.register('myMacro', {
    unnamedArgs: [
        { name: 'req', type: MacroValueType.STRING },
        { name: 'opt', optional: true, defaultValue: 'x' }, // optional args = suffix only
    ],
    description: 'Does X.',
    handler: ({ unnamedArgs: [req, opt] }) => `value: ${req}/${opt ?? 'x'}`,
});
```

Also avoid: registering at every settings change without unregistering (overwrites log a
warning each time — harmless but noisy, `MacroRegistry.js#L304-L308`); and expecting
`returnType` to coerce output (it is metadata only — use `normalize()` in the handler).