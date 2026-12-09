# Command Registration API

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

Registration is one call:
`SlashCommandParser.addCommandObject(SlashCommand.fromProps({ ... }))`
(`@ST:public/scripts/st-context.js#L190-L195` exposes both). `fromProps` is a plain
`Object.assign(new this(), props)` — unknown props are silently kept on the instance,
typo'd props are silently ignored
(`@ST:public/scripts/slash-commands/SlashCommand.js#L45-L48`).

## `SlashCommand.fromProps` fields

`@ST:public/scripts/slash-commands/SlashCommand.js#L29-L68`

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `name` | `string` | — | Command name, **no leading `/`**. Reserved prefixes throw (see `01-architecture.md`) |
| `callback` | `(namedArguments: NamedArguments, unnamedArguments: UnnamedArguments) => string \| SlashCommandClosure \| Promise<string \| SlashCommandClosure>` | — | Handler. Its return value becomes the pipe (`SlashCommandClosure.js#L438`) |
| `helpString` | `string` | `''` | Help/autocomplete HTML |
| `returns` | `string` | — | What the command returns (shown in help; every built-in sets it) |
| `aliases` | `string[]` | `[]` | Extra names; each gets its own registry entry pointing at the same object |
| `splitUnnamedArgument` | `boolean` | `false` | First unnamed arg is the "target", later unnamed args are extra values (used by e.g. `/messages`, push-style commands) |
| `splitUnnamedArgumentCount` | `number` | — | How many leading unnamed args to split |
| `rawQuotes` | `boolean` | `false` | If true, wrapping quotes are NOT stripped from the unnamed argument |
| `namedArgumentList` | `SlashCommandNamedArgument[]` | `[]` | Named (`name=value`) arguments |
| `unnamedArgumentList` | `SlashCommandArgument[]` | `[]` | Positional arguments |

Parser-set (do not set): `isExtension`, `isThirdParty`, `source`
(`SlashCommandParser.js#L83-L93`).

### Handler argument shapes

`@ST:public/scripts/slash-commands/SlashCommand.js#L9-L26`

- **`NamedArguments`**: an object whose own keys are the assigned named-argument values
  (`string | SlashCommandClosure | (string|SlashCommandClosure)[] | undefined`), plus
  underscore-prefixed engine fields:

  | Field | Type | Notes |
  | --- | --- | --- |
  | `args._scope` | `SlashCommandScope` | Current scope (variables, `pipe`) — see `04-scope-variables.md` |
  | `args._parserFlags` | `ParserFlags` | `{STRICT_ESCAPING: boolean, REPLACE_GETVAR: boolean}` |
  | `args._abortController` | `SlashCommandAbortController` | For long-running handlers |
  | `args._debugController` | `SlashCommandDebugController \| undefined` | QR debugger |
  | `args._hasUnnamedArgument` | `boolean` | Initially `unnamedArgumentList.length > 0`; on pipe injection set to `pipe != null` (`SlashCommandClosure.js#L560`) |

- **`UnnamedArguments`**: `string | SlashCommandClosure | (string | SlashCommandClosure)[]`.
  **Pipe-injection rule** (verified, `SlashCommandClosure.js#L555-L591`): the pipe is
  injected into a command **only** when the parsed executor has **zero** unnamed arguments
  AND it is not the first command of the closure AND `executor.injectPipe` is true
  (default `true`, `SlashCommandExecutor.js#L8`). Explicit unnamed args ⇒ pipe ignored
  (the handler may still read `args._scope.pipe` itself). Inside closure bodies injection
  is suppressed even with zero args (`@DOCS:stscript`, "Closures and Piped Arguments").
  The handler receives `value ?? ''` (`SlashCommandClosure.js#L438`).
  Multiple parsed unnamed args: `splitUnnamedArgument: true` ⇒ handler gets an **array**;
  otherwise a single value is unwrapped and 2+ non-closure values are concatenated with
  **no separator** (`value.join('')`, L586-L591).

- **`acceptsMultiple`** named argument → the engine collects repeated occurrences into an
  **array** (`SlashCommandClosure.js#L508-L524`); without it, a repeated named arg logs
  `Named argument assigned multiple times` and overwrites (L523-L525). Discriminate with
  `Array.isArray(args.name)`.

## Argument definitions

`@ST:public/scripts/slash-commands/SlashCommandArgument.js`

### `ARGUMENT_TYPE` constants (L10-L20)

| Constant | Wire value |
| --- | --- |
| `ARGUMENT_TYPE.STRING` | `'string'` |
| `ARGUMENT_TYPE.NUMBER` | `'number'` |
| `ARGUMENT_TYPE.RANGE` | `'range'` |
| `ARGUMENT_TYPE.BOOLEAN` | `'bool'` |
| `ARGUMENT_TYPE.VARIABLE_NAME` | `'varname'` |
| `ARGUMENT_TYPE.CLOSURE` | `'closure'` |
| `ARGUMENT_TYPE.SUBCOMMAND` | `'subcommand'` |
| `ARGUMENT_TYPE.LIST` | `'list'` |
| `ARGUMENT_TYPE.DICTIONARY` | `'dictionary'` |

`typeList` accepts one constant or an array; a single `BOOLEAN`-only type auto-populates
`enumList` with `true`/`false` (L77-L79).

### `SlashCommandArgument.fromProps` (unnamed) — L35-L46

| Prop | Type | Default |
| --- | --- | --- |
| `description` | `string` | (required by convention) |
| `typeList` | `ARGUMENT_TYPE \| ARGUMENT_TYPE[]` | `[ARGUMENT_TYPE.STRING]` |
| `isRequired` | `boolean` | `false` |
| `acceptsMultiple` | `boolean` | `false` |
| `defaultValue` | `string \| SlashCommandClosure` | `null` |
| `enumList` | `(string \| SlashCommandEnumValue)[]` | `[]` |
| `enumProvider` | `(executor, scope) => SlashCommandEnumValue[]` | `null` |
| `forceEnum` | `boolean` | `false` — input must match an enum value |

### `SlashCommandNamedArgument.fromProps` — L97-L110

Same as above **plus** `name` (`string`, required) and `aliasList` (`string[]`, default
`[]`). At execution, an assigned alias is renamed to the definition's canonical name
(`SlashCommandClosure.js#L497-L498`).

## Enum / autocomplete system

- `SlashCommandEnumValue(value, description = null, type = 'enum', typeIcon = '◊',
  matchProvider = null, valueProvider = null, makeSelectable = false)`
  (`@ST:.../SlashCommandEnumValue.js#L62-L70`).
- `enumTypes`: `'enum' | 'command' | 'namedArgument' | 'variable' | 'qr' | 'macro' |
  'number' | 'name'` (+ `getBasedOnIndex(index)` for stable coloring) (L10-L40).
- `commonEnumProviders` catalog (`@ST:.../SlashCommandCommonEnumsProvider.js#L128-L378`):
  `boolean(mode='trueFalse'|'onOff'|'onOffToggle')`, `variables(...'global'|'local'|'scope'|'all')`,
  `numbersAndVariables`, `characters(mode='all')`, `groupMembers(groupId)`,
  `personas({allowPersonaKey})`, `tags(mode)`, `tagsForChar(mode)`,
  `messages({allowIdAfter, allowVars})`, `messageMedia`, `messageNames`, `worlds`,
  `injects`, `types`, `messageRoles`, `backgrounds`,
  `connectionProfiles({includeNone})`, `folderEnum(input, check, {trueOnEmpty})`.
  Each returns a provider function `(executor, scope) => SlashCommandEnumValue[]`
  (some are curried — call as `commonEnumProviders.variables('all')`).
  Accessibility: **not** in `getContext()`; reachable from third-party extensions via
  `getUnstableContext.category('$SlashCommand/Enums')` (sibling lib — `08-ecosystem.md`),
  or build your own entries from the exposed `SlashCommandEnumValue`.

## Return helper (optional, for UI-returning commands)

`slashCommandReturnHelper` (`@ST:.../SlashCommandReturnHelper.js`):

- Return-type union (L8): `'pipe' | 'object' | 'chat-html' | 'chat-text' | 'popup-html' |
  'popup-text' | 'toast-html' | 'toast-text' | 'console' | 'none'`.
- `enumList({allowPipe=true, allowObject=false, allowChat=false, allowPopup=false,
  allowTextVersion=true})` → `SlashCommandEnumValue[]` for a `return=` named argument
  (L25-L36).
- `doReturn(type, value, {objectToStringFunc, objectToHtmlFunc})` → `Promise`
  (L48-L80): `pipe` → `stringValue ?? ''`; `object` → `JSON.stringify(value)`;
  `chat-*` → `sendSystemMessage`; `popup-*` → `callGenericPopup`; `toast-*` → `toastr.info`;
  `console` → `console.info`; `none` → `''`; unknown → `throw new Error('Unknown return type: ...')`.
- HTML variants run `showdown` + `DOMPurify.sanitize`; text variants `escapeHtml` (L60).

## Examples

### Happy path — minimal command

```js
// In an extension's bundled entry (see 08-ecosystem.md):
const { SlashCommandParser, SlashCommand, SlashCommandArgument, ARGUMENT_TYPE } =
    SillyTavern.getContext();

SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: 'example-greet',
    callback: async (args, val) => {
        // val: the unnamed argument (pipe-injected when the script omits it)
        return `Hello, ${val}!`; // return value becomes the pipe
    },
    helpString: 'Greets the given name.',
    returns: 'A greeting string for the pipe.',
    unnamedArgumentList: [
        SlashCommandArgument.fromProps({
            description: 'Name to greet',
            typeList: [ARGUMENT_TYPE.STRING],
            isRequired: true,
        }),
    ],
}));
```

Usage: `/example-greet Alice | /echo` → toast `Hello, Alice!`.

### Robust variant — named args, validation, typed errors

```js
const {
    SlashCommandParser, SlashCommand, SlashCommandNamedArgument,
    SlashCommandArgument, SlashCommandEnumValue, ARGUMENT_TYPE,
} = SillyTavern.getContext();
// NOTE: commonEnumProviders is NOT in getContext() (see §Enum above). Build enum
// entries from the exposed SlashCommandEnumValue (as here), or fetch the provider
// via getUnstableContext.category('$SlashCommand/Enums') — see 08-ecosystem.md.

SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: 'example-count',
    callback: async (args, val) => {
        // 1. Validate the target. Throw Error/TypeError; the engine wraps it in
        //    SlashCommandExecutionError with line/column info (03-execution.md).
        if (typeof val !== 'string' || val.length === 0) {
            throw new TypeError('example-count: target text is required.');
        }
        // 2. acceptsMultiple args arrive as arrays (undefined when not provided):
        const limits = args.limit === undefined
            ? []
            : (Array.isArray(args.limit) ? args.limit : [args.limit]);
        // 3. Scope access: getVariable THROWS when the name is unknown up-chain,
        //    so probe with existsVariable first (04-scope-variables.md):
        const prefix = args._scope.existsVariable('mypass')
            ? String(args._scope.getVariable('mypass'))
            : '';
        return JSON.stringify({ count: val.length, limits, prefix });
    },
    helpString: 'Counts characters with optional limits.',
    returns: 'JSON string {count, limits, prefix}.',
    namedArgumentList: [
        SlashCommandNamedArgument.fromProps({
            name: 'limit',
            description: 'Upper bound(s); repeatable.',
            typeList: [ARGUMENT_TYPE.NUMBER],
            acceptsMultiple: true,
            enumList: [
                new SlashCommandEnumValue('100', 'Default cap', 'number'),
                new SlashCommandEnumValue('1000', 'Large cap', 'number'),
            ],
        }),
    ],
    unnamedArgumentList: [
        SlashCommandArgument.fromProps({
            description: 'Text to count',
            typeList: [ARGUMENT_TYPE.STRING, ARGUMENT_TYPE.VARIABLE_NAME],
            isRequired: true,
            enumList: [new SlashCommandEnumValue('target', 'Any text or variable', 'name')],
        }),
    ],
}));
```

### Anti-pattern 1 — reserved name prefix

```js
// WRONG: throws at registration
SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: ':my-cmd', // starts with ':' — reserved
    callback: () => '',
}));
// Error: Illegal Name. Slash command name cannot begin with ":".
// (@ST:public/scripts/slash-commands/SlashCommandParser.js#L66-L71)
```

**Corrected:** pick a name without the reserved prefixes (`/`, `#`, `:`, `parser-flag`,
`breakpoint`), e.g. `name: 'my-cmd'`.

### Anti-pattern 2 — silently clobbering an existing command

```js
// WRONG: duplicates only console.trace a warning, then overwrite the registry
SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: 'echo', // clobbers the built-in /echo
    callback: () => 'oops',
}));
// (@ST:public/scripts/slash-commands/SlashCommandParser.js#L79-L81, L95)
```

**Corrected:**

```js
if (Object.hasOwn(SlashCommandParser.commands, 'example-greet')) {
    throw new Error('example-greet is already registered; refusing to overwrite.');
}
SlashCommandParser.addCommandObject(/* ... */);
```

### Anti-pattern 3 — deprecated `registerSlashCommand`

```js
// WRONG: deprecated since the object-API migration
const { registerSlashCommand } = SillyTavern.getContext();
registerSlashCommand('example-greet', cb, [], 'help');
// (@ST:public/scripts/st-context.js#L197-L198 marks it deprecated)
```

**Corrected:** use `SlashCommandParser.addCommandObject(SlashCommand.fromProps({...}))`
as in the happy path.