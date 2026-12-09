# STscript Language Reference (distilled)

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. **All facts on this page are docs-verified** against
`@DOCS:stscript` (https://docs.sillytavern.app/usage/st-script/, accessed 2026-12-08)
unless an `@ST` citation says otherwise. The docs are the canonical language spec;
this page is a navigation aid, not a replacement.

## Basics

- A script is a **batch of commands**, each starting with `/`, separated by the command
  separator `|`, executed **sequentially**; each command may write its result to the
  **pipe** for the next (`@DOCS:stscript` §Hello, World!).
- `/pass (text)` writes a constant to the pipe; `/return` is its **alias** (source-verified:
  `@ST:public/scripts/slash-commands.js#L2451-L2465` — `aliases: ['return']`).
- `/echo (text)` shows the value as a toast; `severity=warning|error|info|success`
  (default `info`) styles it (`@DOCS:stscript` §Arguments for `/echo`).
- Constants and pipes are interchangeable where an unnamed argument is expected
  (`/pass Hello | /echo` ≡ `/echo Hello`).

## Arguments

- **Unnamed**: positional, after the command name. Pipe injection applies only when the
  command is parsed with zero unnamed args (source rule: `02-registration.md`).
- **Named**: `name=value`, anywhere in the command. Values with spaces need quotes or
  `\ ` escaping (`@DOCS:stscript` §Spaces).
- **Quotes**: `"` … `"`; literal `"` inside must be escaped: `title="a \"b\" c"`
  (`@DOCS:stscript` §Quotes).
- **Pipe breaker** `||`: stops the previous output from being injected as the next
  command's unnamed argument (`@DOCS:stscript` §Pipe Breakers).

## Escaping (default mode)

| Thing | Escape |
| --- | --- |
| Literal pipe in a value | `\|` |
| Literal quote inside quoted value | `\"` |
| Macro braces | `\{\{char}}` or `\{\{char\}\}` |
| Closure delimiters | `\{:`, `\:}` |
| Space in named-arg value | `\ ` or quotes |

(`@DOCS:stscript` §Escape Sequences.)

## Comments

- **Line comments**: `// …` or `/# …` — terminated by the next `|`; an unterminated line
  comment throws `Unclosed comment at position N` (source-verified:
  `@ST:public/scripts/slash-commands/SlashCommandParser.js#L878-L900` — `testSymbol(/\/[/#]/)`,
  `parseComment`).
- **Block comments**: `/* … *|` — span pipes; do not break the batch
  (`@DOCS:stscript` §Block Comments).

## Closures

- Syntax `{: … :}` — a command list evaluated only when reached
  (`@DOCS:stscript` §Closures).
- Scoped variables: `/let x` (declare), `/var x [value]` (set/get), `{{var::x}}` (read).
  Visibility: a closure sees its own + ancestors' variables, not descendants'; shadowing
  hides ancestors (`@DOCS:stscript` §Scopes).
- Named closures: `/let myClosure {: … :}` then `/:myClosure [args]`; closure parameters
  with defaults: `/let f {: a=1 b= … :}` called as `/:f b=10`
  (`@DOCS:stscript` §Named Closures, §Closure Arguments).
- `{: … :}()` — **immediately executed** closure, replaced by its return value
  (`@DOCS:stscript` §Immediately Executed Closures).
- `/run <closure | label | preset.label>` executes a closure or Quick Reply
  (`@DOCS:stscript` §Named Closures, §Calling procedures).
- The parent's pipe is **not** auto-injected into a child closure's first command;
  reference it explicitly with `{{pipe}}` (`@DOCS:stscript` §Closures and Piped Arguments).

## Flow control

- `/if left=A right=B rule=R else={: … :} {: … :}` — also quoted-string form.
  Rules: `eq`, `neq`, `lt`, `gt`, `lte`, `gte`, `not` (unary), `in`, `nin`
  (`in`/`nin` are case-insensitive substring). Operand resolution order: numeric
  literal → local variable → global variable → string literal (`@DOCS:stscript` §Flow
  control - conditionals).
- `/while left=A right=B rule=R guard=on "commands"` — `guard` defaults `on`, caps at
  **100 iterations**; `guard=off` allows endless (`@DOCS:stscript` §Loops).
- `/times (repeats) "(command)"` — same guard; `{{timesIndex}}` = zero-based iteration
  number (`@DOCS:stscript` §Arguments for `/times`).
- `/break [value]` — exits `/while`, `/times`, `/run` (closure), `/:` (closure) early;
  the optional value replaces the pipe (`@DOCS:stscript` §Breaking out of Loops;
  source: `SlashCommandBreak.value` = first unnamed arg,
  `@ST:public/scripts/slash-commands/SlashCommandBreak.js#L3-L6`).
- `/abort [reason] quiet=<bool default true>` — aborts the whole batch; engine checks
  between commands (`@ST:public/scripts/slash-commands.js#L2364-L2383`; details in
  `03-execution.md`).
- `/return <value>` — alias of `/pass` (see Basics).

## Parser flags

`/parser-flag <FLAG> on|off` — toggle mid-script; defaults settable in user settings
(`@DOCS:stscript` §Parser Flags). Source constants: `PARSER_FLAG.STRICT_ESCAPING = 1`,
`PARSER_FLAG.REPLACE_GETVAR = 2` (`@ST:public/scripts/slash-commands/SlashCommandParser.js#L38-L41`).

- **`STRICT_ESCAPING`**: pipes need no escaping inside quoted values; backslashes can be
  escaped (`\\` → literal backslash before a functional symbol) (`@DOCS:stscript` §Strict
  Escaping).
- **`REPLACE_GETVAR`**: `{{getvar::}}`/`{{getglobalvar::}}` are rewritten to `{{var::}}`
  via injected `/let` + `/getvar` + `/return` executors, so variable content containing
  macro-like text is **not** re-substituted (`@DOCS:stscript` §Replace Variable Macros).

## Math commands

`/add /mul /max /min` (n args), `/sub /div /mod /pow` (2 args), `/sin /cos /log /abs
/sqrt /round` (1 arg), `/rand [round=round|ceil|floor] [from=0] [to=1]` (inclusive
range, fractional by default). Invalid ops, NaN, ±Infinity → **0**. Results are strings
on the pipe (`@DOCS:stscript` §Math operations; source:
`@ST:public/scripts/variables.js#L677-L733` callbacks + `performOperation` → `String(result)`).

## LLM-facing commands (summary — full args in `07-builtin-commands.md`)

`/gen (prompt)`, `/genraw (prompt)`, `/ask name=Char (prompt)`, `/trigger`, `/swipe`,
`/regenerate`, `/continue`; `/inject id=… position=… depth=… (text)` + `/listinjects`,
`/flushinjects`; `/note`, `/interval`, `/depth`, `/position` (Author's Note)
(`@DOCS:stscript` §Using the LLM, §Prompt injections).

## Autocomplete (client behavior)

Matching modes "Starts with" / "Includes" / "Fuzzy" (User Settings → STscript Matching);
works in chat input and the large QR editor; `Ctrl+Space` opens the option list; `{{`
lists macros (`@DOCS:stscript` §Autocomplete).

## Examples

### Happy path — counter with loop guard

```stscript
/setvar key=i 0 |
/while left=i right=5 rule=lt "/addvar key=i 1" |
/getvar i |
/echo i reached {{pipe}} |
/flushvar i
```

Docs example, verbatim shape (`@DOCS:stscript` §Loops). Guard `on` (default) stops at
100 iterations.

### Robust variant — closure with break + abort handling

```stscript
/let run {: n=3
    /times {{var::n}} {:
        /echo tick {{timesIndex}} |
        /if left={{timesIndex}} rule=gte right=1 {:
            /break stopped early at {{timesIndex}} |
        :} |
    :} |
:} |
/:run |
/echo result: {{pipe}}
```

`/break` exits the `/times` loop and sets the pipe to the given value
(`@DOCS:stscript` §Breaking out of Loops). For script-level cancellation use `/abort
[reason]` (quiet by default) — see `03-execution.md`.

### Anti-pattern — unescaped pipe inside a value

```stscript
// WRONG: the "|" splits the command; "b" becomes a separate (failing) command
/echo title=a|b
```

**Corrected** (either):

```stscript
/echo title=a\|b        // default mode: escape the pipe
// or
/parser-flag STRICT_ESCAPING on | /echo title="a|b"   // quoted, strict escaping
```

(`@DOCS:stscript` §Pipes, §Strict Escaping.)