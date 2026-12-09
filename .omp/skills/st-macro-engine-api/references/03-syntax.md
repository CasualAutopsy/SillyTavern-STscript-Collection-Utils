# Macro Language Syntax

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

All syntax below describes the **new engine** (flag `power_user.experimental_macro_engine`,
default on). The legacy regex engine supports only a subset — see "Legacy compatibility"
at the end.

## Basics

- Delimiters: `{{` … `}}` (`Macro.Start` / `Macro.End` tokens,
  `@ST:public/scripts/macros/engine/MacroLexer.js#L54`, `#L78`).
- Names are **case-insensitive** (registry lowercases keys,
  `@ST:public/scripts/macros/engine/MacroRegistry.js#L302`; `@DOCS:macros`).
- Identifier: `/^[a-zA-Z][\w-_]*$/` (`@ST:public/scripts/macros/engine/MacroLexer.js#L17`).
- Whitespace between name, separators and arguments is ignored
  (`@DOCS:macros` "Whitespace in Macro Definitions"; lexer skips `WhiteSpace`,
  `MacroLexer.js#L99`, `EndOfIdentifier` allows `\s+` after the name, `#L76`).

## Argument separators

| Form | Example | Status | Cite |
| --- | --- | --- | --- |
| space (single arg) | `{{roll 1d20}}` | recommended | `@DOCS:macros` "Space Separator"; lexer `EndOfIdentifier` `MacroLexer.js#L76` |
| `::` (multi args) | `{{setvar::k::v}}` | recommended | `@DOCS:macros`; `Args.DoubleColon` token `MacroLexer.js#L83` |
| `:` (single arg) | `{{roll:1d20}}` | **legacy**, works | `@DOCS:macros` "Single Colon Separator (Legacy)"; `Args.Colon` `MacroLexer.js#L84` |
| `=` inside args | — | tokenized | `Args.Equals` `MacroLexer.js#L85` |
| `"` quotes in args | `{{banned "word"}}` | stripped by macro | `Args.Quote` `MacroLexer.js#L86`; quote-stripping in `{{banned}}` handler `@ST:public/scripts/macros/definitions/core-macros.js#L438-L440` |

Argument counts: positional slots per the macro's `unnamedArgs` definition; extra args go
to the `list` tail when the macro declares one (`@ST:public/scripts/macros/engine/MacroRegistry.js#L424-L427`).
Single-arg macros that accept a list also accept the legacy single-string form split on
`::` or commas (`readSingleArgsRandomList`, `core-macros.js#L409-L422`; `\,` escapes a
literal comma).

## Nesting

Macros nest inside arguments and scoped content; **inner macros resolve first**
(`@DOCS:macros` "Nested Macros"; lexer enters `macro_def` mode from `macro_args`,
`MacroLexer.js#L213-L215`). Example: `{{getvar::{{char}}_mood}}` resolves `{{char}}`,
then looks up the variable. Nesting requires the new engine (flag off → not supported
reliably; `@ST:public/index.html#L5516` describes the new engine as fixing exactly this).

## Scoped macros

Any macro accepting ≥1 argument supports scoped syntax; the content between tags becomes
the **last argument** (`@DOCS:macros` "Scoped Macros"; closing-block flag `/` is
`implemented: true`, `@ST:public/scripts/macros/engine/MacroFlags.js#L56-L63`, `#L122-L128`):

```
{{setvar backstory}}
  Born in a small village
  and became a scholar.
{{/setvar}}
```

Equivalent to `{{setvar::backstory::Born in a small village\n  and became a scholar.}}`
after trimming. Closing tags carry **no arguments** (`MacroFlags.js#L58-L59`).

**Auto-trim + dedent:** scoped content is trimmed and de-indented by the first non-empty
line's indentation, unless the `#` flag is set
(`@ST:public/scripts/macros/engine/MacroEngine.js#L350-L413` `trimScopedContent`;
`@DOCS:macros` "Content Trimming").

## Flags

Flags sit between `{{` and the name, may be combined (`{{!?macro}}`), and allow surrounding
whitespace (`@DOCS:macros` "Macro Flags"; lexer `Macro.Flags` pattern `/[!?~#/]/`,
`MacroLexer.js#L63`; parser consumes flags before the identifier,
`@ST:public/scripts/macros/engine/MacroParser.js#L46-L68`).

| Flag | Name | Implemented? | Behavior | Cite |
| --- | --- | --- | --- | --- |
| `/` | Closing Block | **yes** | Marks `{{/name}}` closing tag; content becomes last arg | `MacroFlags.js#L56-L63`, `#L122-L128` |
| `#` | Preserve Whitespace | **yes** | Disables auto-trim/dedent of scoped content; legacy Handlebars `{{#if}}` compat | `MacroFlags.js#L65-L73`, `#L129-L135` |
| `!` | Immediate | **no** (TBD) | Would resolve before other macros | `MacroFlags.js#L28-L33`, `#L94-L100` |
| `?` | Delayed | **no** (TBD) | Would resolve after other macros | `MacroFlags.js#L35-L40`, `#L101-L107` |
| `~` | Re-evaluate | **no** (TBD) | Would mark for re-evaluation | `MacroFlags.js#L42-L47`, `#L108-L114` |
| `>` | Filter | **parsed, not implemented** | Would enable `\|` output filters; filter parsing is **disabled** pending SillyTavern issue #5618 | `MacroFlags.js#L49-L54`, `#L115-L121`; disabled lexer rules `MacroLexer.js#L217-L226` |

Flags reach handlers as `context.flags` (`MacroFlags` object: `immediate`, `delayed`,
`reevaluate`, `filter`, `closingBlock`, `preserveWhitespace`, `raw[]`; typedef
`MacroFlags.js#L10-L19`, parsed by `parseFlags` `#L168-L198`). Only `preserveWhitespace`
and `closingBlock` currently change behavior. **Do not write code against `!`/`?`/`~`/`>`.**

## Comments

`{{// any text}}` resolves to `''` and swallows any arguments; alias `comment` (hidden).
Multi-line: scoped form `{{//}}First\nSecond{{///}}` (`@ST:public/scripts/macros/definitions/core-macros.js#L281-L299`;
lexer `DoubleSlash` token `MacroLexer.js#L69`, enters args mode `#L186`; name-identifier
exception `MacroRegistry.js#L693-L697`).

## Escaping

`\{` and `\}` are literal braces; the post-processor strips the backslashes after
evaluation (`@ST:public/scripts/macros/engine/MacroEngine.js#L302-L308`).
`\{\{notAMacro\}\}` outputs `{{notAMacro}}` as plain text (`@DOCS:macros` "Escaping Macros";
`\{\{` never matches `Macro.Start`, so the inner text passes through untouched).

## Variable shorthands (prefix operators, not flags)

`.` = **local** variable, `$` = **global** variable, placed immediately before the name,
after any flags (`@DOCS:macros` "Variable Shorthands Prefixes"; lexer modes
`MacroLexer.js#L253-L296`; prefixes are *not* flags — `MacroFlags.js#L75-L76`).

Name pattern: `/[a-zA-Z](?:[\w\-_]*[\w])?/` — must end with a word character, so
`my-`/`my--` are invalid shorthands (use `{{getvar::…}}` for exotic names)
(`@ST:public/scripts/macros/engine/MacroLexer.js#L19-L26`; `@DOCS:macros` "Variable Names").

### Operator semantics (verified in `@ST:public/scripts/macros/engine/MacroCstWalker.js#L526-L798`)

| Operator | Operation | Returns | Notes | Cite |
| --- | --- | --- | --- | --- |
| *(none)* | get | value | `{{.myvar}}` ≡ `{{getvar::myvar}}`; `{{$g}}` ≡ `{{getglobalvar::g}}` | `#L674-L676` |
| `=` | set | `''` | value may contain nested macros | `#L678-L680` |
| `++` / `--` | inc / dec | new value | numeric ±1 | `#L682-L686` |
| `+=` | add | `''` | numeric add **or string append** | `#L688-L690` |
| `-=` | sub | `''` | numeric only; non-numeric → warning, var unchanged | `#L692-L698` |
| `\|\|` | logical or | value or fallback | fallback if current **falsy**; lazy | `#L700-L705` |
| `??` | nullish coalescing | value or fallback | fallback only if var **does not exist**; lazy | `#L707-L712` |
| `\|\|=` | or-assign | final value | sets when falsy | `#L714-L723` |
| `??=` | nullish-assign | final value | sets when missing | `#L725-L734` |
| `==` / `!=` | compare | `"true"`/`"false"` | **string** comparison; missing/null/empty treated equal | `#L736-L748`; `@DOCS:macros` |
| `>` `>=` `<` `<=` | numeric compare | `"true"`/`"false"` | NaN operand → warning + `"false"` | `#L750-L792` |

Value expressions are evaluated **lazily and cached** (only when the operator needs them)
(`#evaluateVariableValue`/`#createLazyValue`, `MacroCstWalker.js#L617-L645`, `#L808-L880`).
Operators are dispatched through the same context variable API as the macros
(`ctx.variables.local` / `ctx.variables.global`, `#L656-L658`).

Falsy = empty string or `isFalseBoolean` = one of `off`, `false`, `0` (case-insensitive,
trimmed) (`@ST:public/scripts/utils.js#L1036-L1038`).

> **Conflict (docs vs source):** `@DOCS:macros` lists `no` among `{{if}}` falsy values;
> source `isFalseBoolean` does **not** include `no`. Source wins at this pin.

## `{{if}}` / `{{else}}`

Registered with `delayArgResolution: true` so only the chosen branch is evaluated
(`@ST:public/scripts/macros/definitions/core-macros.js#L134-L213`):

```
{{if condition}}then-content{{else}}else-content{{/if}}
```

- Condition resolution order (handler, `#L159-L193`): leading `!` inverts → nested macros
  resolved via `resolve()` → bare variable shorthand (`.x`/`$x` → `getvar`/`getglobalvar`)
  → bare **registered macro name with 0 required args** is auto-resolved → otherwise the
  literal text.
- Falsy: `''` or `isFalseBoolean` (`#L191-L192`).
- `{{else}}` splits the raw content at **top-level nesting depth 0**; nested `{{if}}`
  blocks are depth-tracked (`splitOnTopLevelElse`, `#L104-L128`). `{{else}}` outside an
  `{{if}}` yields an invisible marker that a post-processor strips
  (`core-macros.js#L20`, `MacroEngine.js#L318-L322`).
- Chosen branch is resolved, then trimmed unless `#` flag set (`#L205-L210`).

## Legacy angle-bracket markers (pre-processor rewrite)

| Legacy | Rewritten to | Cite |
| --- | --- | --- |
| `<USER>` | `{{user}}` | `@ST:public/scripts/macros/engine/MacroEngine.js#L283-L293` |
| `<BOT>` / `<CHAR>` | `{{char}}` | same |
| `<GROUP>` | `{{group}}` | same |
| `<CHARIFNOTGROUP>` | `{{charIfNotGroup}}` | same |

Case-insensitive. `@DOCS:macros` "Legacy Syntax" documents the same table and discourages
new use.

> **Conflict (docs vs source):** docs describe `{{charIfNotGroup}}` as "Character name
> (empty in groups)"; source registers it as a **hidden alias of `{{group}}`** (group
> member names, or the character name in solo chats) —
> `@ST:public/scripts/macros/definitions/env-macros.js#L30-L36`. Source wins at this pin.

## Example triad

### Happy path — conditional block with a stable variable

```
{{if {{getvar::weather}}}}
  Current weather: {{getvar::weather}}
{{else}}
  Weather unknown.
{{/if}}
```

Only the taken branch evaluates; `{{else}}` content is skipped entirely
(`core-macros.js#L195-L211`).

### Robust variant — whitespace-preserving code block + numeric guard

```
{{#setvar::codeSnippet}}
    function hello() {
        return "world";
    }
{{/setvar}}
{{if {{.hp > 0}}}}Health OK{{/if}}
```

`#` keeps the exact indentation/newlines (`@DOCS:macros` "Preserve Whitespace Flag";
`MacroFlags.js#L65-L73`). The comparison returns `"true"`/`"false"`, and NaN operands warn
instead of throwing (`MacroCstWalker.js#L750-L759`).

### Anti-pattern → correction

```
// ✗ ANTI-PATTERNS:

// 1. New-engine-only syntax shipped to users who may have the flag OFF.
//    With power_user.experimental_macro_engine=false the legacy regex engine runs
//    and nested/scoped/{{if}} syntax is NOT resolved reliably:
{{setvar::greeting::Hello, {{user}}!}}
{{if .ready}}GO{{/if}}

// 2. Expecting `|` to chain or filter macro output — filter parsing is disabled
//    pending SillyTavern issue #5618 (MacroLexer.js#L217-L226):
{{pick::a::b}} | {{random::x::y}}

// 3. Variable shorthand whose name ends in a hyphen — invalid per
//    MACRO_VARIABLE_SHORTHAND_PATTERN (MacroLexer.js#L26):
{{.my-var-}}
```

```
// ✓ CORRECTED:

// 1a. If you control the runtime, require/enable the engine (default is already true).
// 1b. If you must support the flag being OFF, stick to flat legacy-compatible macros
//     and resolve names in a separate step:
{{setvar::greeting::Hello}}
{{getvar::greeting}} {{user}}
//     (or detect the flag and branch in your own code before substituting)

// 2. Resolve each macro separately; there is no pipe/filter chaining yet:
{{pick::a::b}}
{{random::x::y}}

// 3a. Use a shorthand-safe name:
{{.my_var}}
// 3b. Or use the full macro for exotic names (hyphens allowed as args, not shorthand tails):
{{getvar::my-var-}}
```