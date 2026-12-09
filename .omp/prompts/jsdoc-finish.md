---
description: Fill in and normalize the function JSDoc in one file
---

Audit every function in `$1` and bring its JSDoc block into full compliance
with this repo's lint-enforced JSDoc rules (eslint-plugin-jsdoc,
`jsdoc/flat/recommended-mixed`; `eslint.config.js` is authoritative).

For each function:
- No JSDoc → write one.
- JSDoc present but incomplete or malformed → fix it.
- Already compliant → leave untouched.

How to document:
- Satisfy the lint rules: required description, required tags (`@param`,
  `@returns`, `@throws`), the repo's enforced tag order, and blank lines
  between tag groups.
- Match the documentation style of already-documented functions in this file
  and its siblings — first-line phrasing, how return/param types are written
  (inline vs. file-level `@typedef` aliases), and how thoroughly thrown errors
  are listed. Do not invent a convention the surrounding code does not use.
- If a doc needs a file-level `@typedef` alias that does not exist yet, you
  may add only that missing alias line — the sole permitted edit outside a
  function block.

Constraints:
- Comments only — no code changes, no renames, no reformatting.
- Do NOT add or edit the `@file` overview header. If it is missing or
  non-compliant, report it as a separate out-of-scope finding in your reply.

Verify by running the project lint scoped to this file (e.g.
`npx eslint $1`). Done when the only remaining JSDoc warning is an optional
`@file` one; every function-block and `@typedef` warning must be resolved.