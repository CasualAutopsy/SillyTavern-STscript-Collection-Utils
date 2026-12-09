# Built-in Command Catalog

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08.

⚠️ **Grading:** rows marked `@DOCS` are transcribed from the official docs, which carry
an explicit warning: *"This is not an exhaustive list as it is updated rarely. For the
most up-to-date list of commands that will work in your instance, use the `/help` slash
chat command"* (`@DOCS:slashlist`; repeated at `@DOCS:stscript` §Extension commands).
Rows marked `@ST` were cross-checked in source at the pinned commit. Extension-provided
commands (last section) vary per install — never assume they exist.

Runtime source of truth: `SlashCommandParser.commands` registry
(`@ST:public/scripts/slash-commands/SlashCommandParser.js#L44`), built by
`initDefaultSlashCommands()` (`@ST:public/scripts/slash-commands.js#L226`) +
`registerVariableCommands()` (`@ST:public/scripts/variables.js#L902`).

## I/O (`@DOCS:stscript`)

| Command | Arguments | Returns (pipe) |
| --- | --- | --- |
| `/echo` | `(text)`, `severity=warning\|error\|info\|success` (def `info`) | toast; text |
| `/popup` | `(text)`, `large=`, `wide=`, `okButton=`, `tooltip=`, `icon=` | user input or empty on cancel |
| `/input` | `(text)`, `large=`, `wide=`, `okButton=`, `rows=` (def 1), `placeholder=`, `tooltip=`, `icon=` | entered text |
| `/buttons` | `labels=["a","b"]`, `(text)` | clicked label or `''` |
| `/setinput` | `(text)` | replaces chat input contents |
| `/speak` | `voice="name"`, `(text)` | TTS narration |
| `/beep` | — | notification sound |

Lite HTML is supported by `/popup` and `/buttons` text.

## Variables (`@DOCS:stscript`; registration `@ST:public/scripts/variables.js#L902+`)

| Command | Form | Notes |
| --- | --- | --- |
| `/getvar` `/getglobalvar` | `name` or `index=…` | read; undefined → `''` (or `0` for add/inc/dec) |
| `/setvar` `/setglobalvar` | `key=name value` or `index=…` | write; `index=` creates `[]` (numeric) / `{}` (string) |
| `/addvar` `/addglobalvar` | `key=name increment` | numeric add or string concat; pushes to arrays |
| `/incvar` `/incglobalvar` | `name` | +1 |
| `/decvar` `/decglobalvar` | `name` | −1 |
| `/flushvar` `/flushglobalvar` | `name` | delete |

All write their result to the pipe. Local = chat metadata, global = `settings.json`;
local wins on name collision (`@DOCS:stscript` §Variables). Macros: `{{getvar::n}}`,
`{{setvar::n::v}}`, `{{addvar::n::v}}`, `{{incvar::n}}`, `{{decvar::n}}` (+ `global`
variants); set/add macros expand to `''` (`@DOCS`). Scope vars: `/let`, `/var`,
`{{var::n}}` (`05-stscript-language.md`).

## Flow control

| Command | Arguments | Source |
| --- | --- | --- |
| `/if` | `left=`, `right=`, `rule=eq\|neq\|lt\|gt\|lte\|gte\|not\|in\|nin`, `else=`, unnamed true-branch | `@DOCS` |
| `/while` | `left=`, `right=`, `rule=`, `guard=on\|off` (def `on`, 100-iter cap), `"commands"` | `@DOCS` |
| `/times` | `(repeats)`, `"(command)"`, `guard=`; `{{timesIndex}}` | `@DOCS` |
| `/break` | `[value]` | `@ST` `SlashCommandBreak.js#L3-L6` |
| `/abort` | `[reason]`, `quiet=` (BOOLEAN, def `'true'`) | `@ST:public/scripts/slash-commands.js#L2364-L2383` |
| `/pass` (alias `/return`) | `(text)`; arrays of closures rejected; string arrays JSON-stringified | `@ST:public/scripts/slash-commands.js#L2451-L2465` |
| `/parser-flag` | `STRICT_ESCAPING`, `REPLACE_GETVAR` on/off | `@ST:…/SlashCommandParser.js#L38-L41` |
| `/breakpoint` | — (debugger; QR editor) | `@DOCS` §Debugger |
| `/run` | `closure \| Label \| preset.label` | `@ST:…/slash-commands.js#L4218-L4251` |
| `/:name` | shorthand for `/run` (closures + QRs) | `@DOCS` §Named Closures |
| `/delay` | `(ms)` | `@ST:public/scripts/slash-commands.js#L2479` |

## Math (`@DOCS:stscript` §Math; callbacks `@ST:public/scripts/variables.js#L677-L733`)

`/add /mul /max /min` (n args) · `/sub /div /mod /pow` (2) · `/sin /cos /log /abs
/sqrt /round` (1) · `/rand [round=round|ceil|floor] [from=0] [to=1]`.
Div-by-zero / NaN / Infinity → `0`. Results stringified onto the pipe.
`/add` is registered with `splitUnnamedArgument: true` + `acceptsMultiple: true`
(`@ST:public/scripts/variables.js#L1586-L1604`).

## LLM generation (`@DOCS:stscript` §Using the LLM, §Temporal character)

| Command | Arguments |
| --- | --- |
| `/gen` | `(prompt)`, `lock=on\|off` (def off), `stop=[]` (JSON string array) |
| `/genraw` | `(prompt)`, `lock=`, `stop=`, `instruct=on\|off` (def on), `as=system\|char` (Text Completion only) |
| `/ask` | `name=` **required** (character name or avatar key), `return=` (def `pipe`) |
| `/trigger` | optional 1-based group member index or name |
| `/swipe` `/regenerate` `/continue` | — |

Generated text goes to the pipe.

## Prompt injections (`@DOCS:stscript` §Prompt injections)

`/inject id=… position=after\|before\|chat depth=… (text)` (def position `after`, depth
`4`; same `id` overwrites; empty text unsets) · `/listinjects` · `/flushinjects` ·
`/note (text)` · `/interval` · `/depth` · `/position` (Author's Note controls).

## Chat messages (`@DOCS:stscript` §Access chat messages)

| Command | Arguments | Notes |
| --- | --- | --- |
| `/messages` | `names=on\|off` (def on), `start-finish` | **inclusive** range; unsatisfiable → `''`; hidden-from-prompt messages excluded |
| `/send` | `(text)`, `at=` (zero-based insert position) | as user/persona |
| `/sendas` | `name=` required, `(text)`, `at=` | as any character |
| `/sys` | `(text)`, `at=` | neutral narrator; name via `/sysname` |
| `/comment` | `(text)`, `at=` | hidden from prompt |
| `/addswipe` | `(text)` | swipe on last character message |
| `/hide` `/unhide` | `id \| start-finish` | prompt visibility |
| `/cut` | `id \| start-finish` | **destructive, no undo** |
| `/del` | `(number)` | delete last N — destructive |
| `/delswipe` | `(1-based swipe id)` | destructive |
| `/delname` | `(character name)` | delete all their messages — destructive |
| `/delchat` | — | deletes current chat — destructive |

`{{lastMessageId}}` / `{{lastMessage}}` macros give the latest message index/text.

## Character management (`@DOCS:stscript`)

`/char-create` · `/char-update` (named-arg data) · `/char-get` (JSON to pipe) ·
`/char-delete (name)` · `/char-duplicate (name)` · `/tag-import (name)`.

## World Info / Lorebook (`@DOCS:stscript` §World Info commands)

`/getchatbook` · `/findentry file= field= [text]` (def field `key`, fuzzy → UID) ·
`/getentryfield file= field= [UID]` (def field `content`) · `/setentryfield file= uid=
field= [text]` (comma list for key fields) · `/createentry file= key= [content]` (→ UID).
Full valid-field table (33 fields incl. `order`, `position` 0-6, `role` 0-2,
`selectiveLogic` 0-3, probability, depth, filters) is in the docs page — consult it
before writing `field=` values.

## Text manipulation (`@DOCS:stscript` §Text manipulation)

| Command | Arguments |
| --- | --- |
| `/trimtokens` | `limit=` **required**, `direction=start\|end` (def `end`), `(input)` |
| `/trimstart` `/trimend` | `(input)` → sentence-trimmed |
| `/fuzzy` | `list=` **required** (JSON array or variable), `(input)` → best match |
| `/regex` | `name=scriptName`, `[text]` — runs an **enabled** Regex-extension script |

`/fuzzy` additionally accepts `threshold=` (source example:
`@ST:public/scripts/slash-commands.js#L2445`: `/fuzzy list=["a","b","c"] threshold=0.4 abc`).

## Loader (`@DOCS:stscript` §Loader commands)

`/loader-show (text)` · `/loader-hide` · `/loader-wrap (closure)` · `/loader-stop`.

## Quick Replies management (`@DOCS:stscript` §Quick Replies management commands)

`/qr-create` (`set=`, `label=`, `hidden=`, `startup=`, `user=`, `bot=`, `load=`, `title=`,
message) · `/qr-delete (set= [label])` · `/qr-update` (adds `newlabel=`) · `/qr-get`
(`set=`, `id=`) · `/qr-presetadd` / `/qr-presetupdate` (`enabled=`, `nosend=`, `before=`,
`slots=`, `inject=`) · `/qr-contextadd` (`set=`, `label=`, `chain=`, `[preset]`) ·
`/qr-contextclear` · `/qr-contextdel`. `|{}` escaping inside QR commands applies.
QR auto-execution triggers: app startup, user message, AI message, chat load, group
reply, World Info Automation ID (`@DOCS` §Automatic execution).

## UI navigation & styling (`@DOCS:stscript` §UI interaction)

`/random` · `/go (name)` (exact → prefix → substring) · `/bubble` `/flat` `/single`
(chat styles) · `/movingui (name)` · `/resetui` · `/panels` · `/bg (name)` (fuzzy;
respects chat bg lock) · `/lockbg` `/unlockbg`.

## Misc core

`/help` — **alias of the `/?` command** (`@ST:public/scripts/slash-commands.js#L661-L663`:
`name: '?'`, `aliases: ['help']`; `/help slash` variant verified at `@DOCS:stscript`
§Extension commands) ·
`/api` (switch API, `@DOCS`) · `/sysname` (`@ST:…/slash-commands.js#L1399`) ·
`/persona` (`@DOCS`) · `/imagine` (extension-provided in default installs) ·
`/comment` (`@DOCS`, also in §Chat messages above).

## Extension-provided examples (vary per install — `@DOCS:stscript` §Extension commands)

`/websearch (query)` · `/imagine (prompt)` · `/emote (sprite)` · `/costume (subfolder)` ·
`/music (name)` · `/ambient (name)` · `/roll (dice formula)`.

**Never assume these exist.** Enumerate at runtime via `SlashCommandParser.commands`
(keys are lowercased-as-registered names + aliases; values are `SlashCommand` objects
with `helpString`, `returns`, argument lists) or `/help slash` in a client.

## Example — discovering the live registry from extension code

```js
const { SlashCommandParser } = SillyTavern.getContext();
const names = Object.keys(SlashCommandParser.commands).sort();
// names includes every registered command AND alias; e.g. 'return' maps to the
// /pass command object (aliases share the object — SlashCommandParser.js#L97-L101)
const pass = SlashCommandParser.commands['return'];
console.log(pass.name, pass.returns, pass.unnamedArgumentList);
```