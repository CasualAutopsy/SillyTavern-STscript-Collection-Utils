---
description: Add a VS Code snippet entry to the project code-snippets file
---

Add a new VS Code snippet entry to `.vscode/sillytavern-snippets.code-snippets` from the code and optional extra instructions appended below. Follow the conventions already established in that file:

- Entry key: Title Case name describing the code, e.g. "Slash Command Unnamed Argument".
- Prefix: short kebab-case trigger consistent with the existing entries (`ctx-slash`, `named-list`, `named-arg`, `unnamed-list`, `unnamed-arg`); keep list/argument pairs aligned.
- Body: one array element per line, preserving the given code's exact indentation, quoting, and trailing commas; array-element form keeps its trailing comma.
- Apply the extra instructions literally. Known patterns from this project: "cursor in the center of the array" means one numbered tab stop on its own indented line inside the brackets; "replace each prop value with a cursor position marker" means one numbered tab stop per prop value, in order, with string values keeping their quotes around the marker and array literals keeping their brackets with the marker inside.
- Read the file first; if an entry for the same code already exists, do not duplicate it — verify it matches and report instead.
- After editing, validate the file with `jq empty` and list the resulting entries and prefixes.

Code and extra instructions: