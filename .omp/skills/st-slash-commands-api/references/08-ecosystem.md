# Extension Ecosystem & Sibling Libraries

**API version:** SillyTavern 1.19.1 @ commit `4415f91041b9f716b5de6f32b3401684319bd7cc`.
Researched 2026-12-08. Citation tags resolve per `../SKILL.md`.

## Where third-party code lives

- Third-party extensions must sit under `public/scripts/extensions/third-party/<name>/`.
  The registration call-stack check in `addCommandObjectUnsafe` derives `isThirdParty`
  and the extension folder `source` from that path
  (`@ST:public/scripts/slash-commands/SlashCommandParser.js#L83-L93`). Moving the folder
  changes attribution (display-only) but also breaks any relative imports you rely on.
- ST loads whatever `manifest.json` points at (typically a bundled file you build
  yourself, e.g. `dist/main.bundled.js`); ST does **not** compile your sources.
  `loading_order` (integer) and `dependencies` (array of `third-party/<name>` paths)
  control init sequence.
- **ST core modules are not importable from your bundle.** There is no package export
  for `public/scripts/slash-commands/*`; the supported reach-in points are
  `SillyTavern.getContext()` (see `01-architecture.md`) and the sibling libs below.

## Sibling libraries (present in this install, verified from their sources)

### STLibs-Unstable-Context — `globalThis.getUnstableContext`

- `manifest.json`: `loading_order: 1`, no dependencies.
- Exposes `{ module: getUnstableContextModule, category: getUnstableContextCategory }`
  (`src/main.ts#L4-L7`).
- `category(label)` dynamically imports a fixed set of ST core modules and returns their
  exports (`src/core/import.ts#L23-L35`). **Both categories, exhaustively:**

  | Category | Exports |
  | --- | --- |
  | `$SlashCommand/Closures` | `SlashCommandBreakController`, `SlashCommandClosure`, `SlashCommandNamedArgumentAssignment` |
  | `$SlashCommand/Enums` | `SlashCommandCommonEnumsProvider` (→ `commonEnumProviders`), `SlashCommandEnumValue` |

- Module namespaces map 1:1 to ST core files, e.g.
  `'@slash-commands/SlashCommand'` → `public/scripts/slash-commands/SlashCommand.js`
  (`src/types/st-modules.d.ts#L112-L116`).
- Usage pattern (working code in `SillyTavern-Collection-Tools/src/utils/closures.js`):

  ```js
  const {
      SlashCommandBreakController,
      SlashCommandNamedArgumentAssignment,
  } = await getUnstableContext.category('$SlashCommand/Closures');
  ```

- **Risk note:** these classes are explicitly *unstable* — not part of `getContext()`'s
  contract; upstream refactors can move/rename them without notice. Prefer
  `getContext()` members; use categories only for what they're missing (closure driving,
  enum providers).

### STLibs-Parse-and-Assert — `globalThis.STPALib`

- `manifest.json`: `loading_order: 2`, depends on `third-party/STLibs-Unstable-Context`.
- `src/main.js#L8-L13`: `globalThis.STPALib = { STAssert, ExtAssert, STParse,
  EnumProviders: parseAndAssertEnums }`; also registers the `/assert` command
  (`assertCMDs()` → `src/main/cmds/assert-cmds.js#L21`).
- `STAssert` static checkers used by command handlers (each throws `TypeError(msg)`):
  `isString` (`src/main/st-assert.js#L91`), `isArray` (L127), `isClosure` (L200), plus
  others in the same file.
- `STParse` (`src/main/st-parse.js#L12`) provides value-resolution helpers
  (literal → value, variable shorthand, integer/number/boolean conversion,
  variable getter/setter pairs) — the standard toolkit for argument resolution in
  handler code.

These are **community libs, not SillyTavern core**. Nothing in ST guarantees their
presence; a skill-level rule: code that may run on a bare ST install must feature-detect
(`typeof STPALib !== 'undefined'`, `typeof getUnstableContext !== 'undefined'`) or depend
on them via `manifest.json`.

## Stale copies on disk — do not cite

This machine's tree contains **nested older checkouts** inside a third-party extension:

- `public/scripts/extensions/third-party/Extension-PromptMirror/repos/SillyTavern`
  (git commit `51ad27fb8`, 2026-05-03 — months older than the canonical pin)
- `public/scripts/extensions/third-party/Extension-PromptMirror/repos/SillyTavern-Docs`

They were distinguished from the canonical checkout by `git remote -v` +
`git describe` at the repo root (canonical: `https://github.com/SillyTavern/SillyTavern.git`,
`1.19.1-73-g4415f9104`). **All citations in this skill resolve to the canonical root
checkout at the pinned commit.** Never cite files under `Extension-PromptMirror/repos/`.

## Working example (real, in-tree)

`SillyTavern-Collection-Tools` (47 STscript commands) is a live reference implementation
of everything in this skill: registration (`src/core/cmds/**/*-cmds.js`), closure driving
(`src/utils/closures.js`), assertion-based validation (`STPALib.STAssert`), and the
webpack build that produces the committed `dist/main.bundled.js` ST actually loads.