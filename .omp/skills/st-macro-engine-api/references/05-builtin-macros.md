# Built-in Macro Catalog

**API version:** SillyTavern 1.19.1, commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

Scope: everything registered by `initRegisterMacros()` (`@ST:public/scripts/macros/macro-system.js#L66-L85`)
plus core-script registrations. **The live registry is authoritative** — extensions add
macros at runtime (`/? macros` in a client, or `MacroRegistry.getAllMacros()`).
All names case-insensitive; all return strings after normalization
(`references/04-environment.md`). "Args" = unnamed positional args unless noted.

## Utility (`definitions/core-macros.js`)

| Macro | Args | Returns | Notes | Cite |
| --- | --- | --- | --- | --- |
| `{{space}}` | count? (int, def 1) | spaces | | `core-macros.js#L32-L47` |
| `{{newline}}` | count? (int, def 1) | `\n`×count | | `#L50-L65` |
| `{{noop}}` | — | `''` | | `#L68-L73` |
| `{{trim}}` | content? | `''` | non-scoped: post-processor removes it + surrounding newlines; scoped: returns auto-trimmed content | `#L77-L94`; post-proc `@ST:public/scripts/macros/engine/MacroEngine.js#L313-L316` |
| `{{if}}` | condition, content | branch or `''` | see `03-syntax.md`; `delayArgResolution` | `#L134-L213` |
| `{{else}}` | — | invisible marker | only meaningful inside `{{if}}` | `#L217-L225` |
| `{{//}}` (name `//`) | any | `''` | comment; hidden alias `comment`; scoped form `{{//}}…{{///}}` | `#L282-L299` |
| `{{input}}` | — | send-textarea value | DOM read | `#L228-L233` |
| `{{reverse}}` | value | reversed string | code-point safe (`Array.from`) | `#L266-L279` |
| `{{banned}}` | word | `''` | strips quotes; pushes to TextGen ban list when `main_api === 'textgenerationwebui'` | `#L425-L447` |
| `{{outlet}}` | key | WI outlet prompt | reads `extension_prompts[CUSTOM_WI_OUTLET(key)]` | `#L450-L468` |

## Random (`definitions/core-macros.js`)

| Macro | Args | Returns | Notes | Cite |
| --- | --- | --- | --- | --- |
| `{{roll}}` | formula | int as string | droll syntax; digits-only → `1dX`; invalid → `warn()` + `''` | `#L303-L337` |
| `{{random}}` | list (`list: true`) | random item | re-rolls every evaluation; single-arg legacy splits on `::` then commas (`\,` escape) | `#L340-L360`, `#L409-L422` |
| `{{pick}}` | list (`list: true`) | stable item | seeded by chatIdHash + contentHash + **globalOffset** + `chat_metadata.pick_reroll_seed`; `/reroll-pick` resets | `#L363-L407` |

## Names (`definitions/env-macros.js`)

| Macro | Aliases | Returns | Cite |
| --- | --- | --- | --- |
| `{{user}}` | — | persona username | `env-macros.js#L16-L21` |
| `{{char}}` | — | character name | `#L23-L28` |
| `{{group}}` | `charIfNotGroup` (hidden) | group members incl. muted, or char name in solo | `#L30-L36` |
| `{{groupNotMuted}}` | — | group members excl. muted | `#L38-L43` |
| `{{notChar}}` | — | all participants except current speaker | `#L45-L51` |

## Character card & persona (`definitions/env-macros.js`)

| Macro | Aliases | Returns | Cite |
| --- | --- | --- | --- |
| `{{charPrompt}}` | — | Main Prompt override | `#L53-L58` |
| `{{charInstruction}}` | — | Post-History Instructions override | `#L60-L65` |
| `{{charDescription}}` | `description` | description | `#L67-L73` |
| `{{charPersonality}}` | `personality` | personality | `#L75-L81` |
| `{{charScenario}}` | `scenario` | scenario | `#L83-L89` |
| `{{persona}}` | — | persona description | `#L91-L96` |
| `{{mesExamplesRaw}}` | — | unformatted examples | `#L98-L103` |
| `{{mesExamples}}` | — | examples, instruct-formatted when instruct mode on | `#L105-L126` |
| `{{charDepthPrompt}}` | — | @ Depth Note | `#L128-L133` |
| `{{charCreatorNotes}}` | `creatorNotes` | creator notes | `#L135-L141` |
| `{{charFirstMessage}}` | `greeting` | greeting; arg index? (int): 0 = main, 1+ = alternate greetings, OOB → `''` | `#L143-L166` |
| `{{charVersion}}` | `version`, `char_version` (both hidden) | card version | `#L168-L178` |
| `{{original}}` | — | one-shot original message | `#L187-L196`; edge case in `04-environment.md` |

## Chat & swipes (`definitions/chat-macros.js`)

| Macro | Returns | Notes | Cite |
| --- | --- | --- | --- |
| `{{lastMessage}}` | last message text | skips swipes-in-progress | `chat-macros.js#L9-L14`, helper `#L83-L106` |
| `{{lastMessageId}}` | int index | | `#L16-L22` |
| `{{lastUserMessage}}` | text | `is_user && !is_system` | `#L24-L29`, helper `#L108-L111` |
| `{{lastCharMessage}}` | text | `!is_user && !is_system` | `#L31-L36`, helper `#L113-L116` |
| `{{firstIncludedMessageId}}` | int \| `''` | `chat_metadata.lastInContextMessageId` | `#L38-L44`, helper `#L118-L121` |
| `{{firstDisplayedMessageId}}` | int \| `''` | DOM `#chat .mes` mesid | `#L46-L52`, helper `#L123-L130` |
| `{{lastSwipeId}}` | 1-based int \| `''` | | `#L54-L60`, helper `#L132-L139` |
| `{{currentSwipeId}}` | 1-based int \| `''` | `swipe_id + 1` | `#L62-L68`, helper `#L141-L148` |
| `{{allChatRange}}` | `"0-N"` or `''` | empty chat → `''` | `#L70-L77` |

## Time & date (`definitions/time-macros.js`) — moment.js formats

| Macro | Args | Format | Cite |
| --- | --- | --- | --- |
| `{{time}}` | offset? (`UTC±N`) | `LT`; offset → `moment().utc().utcOffset(N).format('LT')` | `time-macros.js#L11-L39` |
| `{{date}}` | — | `LL` | `#L41-L46` |
| `{{weekday}}` | — | `dddd` | `#L48-L53` |
| `{{isotime}}` | — | `HH:mm` | `#L55-L60` |
| `{{isodate}}` | — | `YYYY-MM-DD` | `#L62-L67` |
| `{{datetimeformat}}` | format string | any moment format | `#L69-L83` |
| `{{idleDuration}}` | — | humanized since last user message; `'just now'` fallback; hidden alias `idle_duration` | `#L85-L92`, helper `#L121-L151` |
| `{{timeDiff}}` | left, right | humanized **absolute** difference | `#L94-L119` |

Legacy `{{time_UTC-10}}` is pre-processed into `{{time::UTC-10}}`
(`@ST:public/scripts/macros/engine/MacroEngine.js#L276-L281`).

## Variables (`definitions/variable-macros.js`) — via `getContext().variables`

Local set: `setvar name value` · `addvar name value` (numeric add or string append) ·
`incvar name` / `decvar name` (return new value, NUMBER) · `getvar name` ·
`hasvar name` (alias `varexists`, returns `"true"`/`"false"`) · `deletevar name`
(alias `flushvar`) · `setvarkey name key value` (alias `setvarindex`; creates object/array
by key type) · `getvarkey name key` (alias `getvarindex`).
Global set: identical with `global` inserted — `setglobalvar`, `addglobalvar`,
`incglobalvar`, `decglobalvar`, `getglobalvar`, `hasglobalvar` (alias `globalvarexists`),
`deleteglobalvar` (alias `flushglobalvar`), `setglobalvarkey` (alias `setglobalvarindex`),
`getglobalvarkey` (alias `getglobalvarindex`).

Cites: `variable-macros.js` — setvar `#L11-L32`, addvar `#L35-L56`, incvar `#L59-L76`,
decvar `#L79-L96`, getvar `#L99-L116`, hasvar `#L119-L136`, deletevar `#L139-L156`,
setvarkey `#L159-L186`, getvarkey `#L189-L212`, setglobalvar `#L215-L237`,
addglobalvar `#L239-L261`, incglobalvar `#L263-L281`, decglobalvar `#L283-L301`,
getglobalvar `#L303-L321`, hasglobalvar `#L323-L341`, deleteglobalvar `#L343-L361`,
setglobalvarkey `#L363-L391`, getglobalvarkey `#L393-L416`.

Variable shorthands `{{.name …}}` / `{{$name …}}` map onto these
(`references/03-syntax.md`).

## Runtime state (`definitions/state-macros.js`, `definitions/core-macros.js`, `definitions/env-macros.js`)

| Macro | Args | Returns | Cite |
| --- | --- | --- | --- |
| `{{maxPrompt}}` | — | int string; alias `maxPromptTokens` | `core-macros.js#L236-L243` |
| `{{maxContext}}` | — | int string; alias `maxContextTokens` | `#L246-L253` |
| `{{maxResponse}}` | — | int string; alias `maxResponseTokens` | `#L256-L263` |
| `{{model}}` | — | generating model name | `env-macros.js#L180-L185` |
| `{{isMobile}}` | — | `"true"`/`"false"` (BOOLEAN) | `env-macros.js#L198-L204` |
| `{{lastGenerationType}}` | — | `"normal"`/`"impersonate"`/`"regenerate"`/`"quiet"`/`"swipe"`/`"continue"`, `''` after chat switch | `state-macros.js#L35-L41`, tracking `#L8-L26` |
| `{{hasExtension}}` | extensionName | `"true"`/`"false"`; unknown extension → `"false"` | `state-macros.js#L43-L56` |

## Prompt templates (`definitions/instruct-macros.js`)

All return `''` when their feature is disabled (`instruct.enabled` / `sysprompt.enabled`),
except `{{exampleSeparator}}`/`{{chatStart}}` which are always on
(`instruct-macros.js#L10-L31`, `#L33-L57`). Primary → visible aliases:

- `instructStoryStringPrefix`, `instructStoryStringSuffix`
- `instructUserPrefix` (`instructInput`), `instructUserSuffix`
- `instructAssistantPrefix` (`instructOutput`), `instructAssistantSuffix` (`instructSeparator`)
- `instructSystemPrefix`, `instructSystemSuffix`
- `instructFirstAssistantPrefix` (`instructFirstOutputPrefix`), `instructLastAssistantPrefix` (`instructLastOutputPrefix`)
- `instructFirstUserPrefix` (`instructFirstInput`), `instructLastUserPrefix` (`instructLastInput`)
- `instructStop`, `instructUserFiller`, `instructSystemInstructionPrefix`
- `defaultSystemPrompt` (`instructSystem`, `instructSystemPrompt`)
- `systemPrompt` — custom handler: character prompt override when
  `prefer_character_prompt` and card has one (`#L59-L70`)
- `exampleSeparator` (`chatSeparator`), `chatStart`

## Registered outside `definitions/` (core scripts & bundled extensions)

| Macro | Source | Cite |
| --- | --- | --- |
| `{{authorsNote}}`, `{{charAuthorsNote}}`, `{{defaultAuthorsNote}}` | authors-note plugin | `@ST:public/scripts/authors-note.js#L589-L603` |
| `{{reasoningPrefix}}`, `{{reasoningSuffix}}`, `{{reasoningSeparator}}` | reasoning module | `@ST:public/scripts/reasoning.js#L1195-L1212` |
| `{{summary}}` | memory extension (flag-dependent dual registration) | `@ST:public/scripts/extensions/memory/index.js#L1119-L1130` |
| `{{charPrefix}}`, `{{charNegativePrefix}}` | stable-diffusion extension | `@ST:public/scripts/extensions/stable-diffusion/index.js#L5977-L5997` |

## Docs cross-check

`@DOCS:macros` "Common Macros by Category" matches this catalog at the pin, except:

- docs list `{{charIfNotGroup}}` as "Character name (empty in groups)" — source says
  hidden alias of `{{group}}` (see `03-syntax.md` conflict note);
- docs' `{{if}}` falsy list includes `no` — source `isFalseBoolean` does not
  (`@ST:public/scripts/utils.js#L1036-L1038`);
- docs omit `setvarkey`/`getvarkey` (+ aliases) and the hidden legacy aliases above —
  they exist in source;
- docs list `{{summary}}` as built-in — it is extension-registered (memory).