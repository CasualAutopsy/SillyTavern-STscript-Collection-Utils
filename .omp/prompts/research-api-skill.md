---
description: Research an external API and author a grounding skill for a coding agent
---

Research the API **$1** and create an agent skill that grounds a coding agent
working against it. The skill must contain only verified, source-cited facts —
it exists so the agent never invents endpoints, parameters, or auth schemes.

## Inputs

- API: $1
- Documentation: {{ args[1] | default("not provided — find it via web search; prefer official docs and any OpenAPI/JSON Schema spec") }}
- Skill destination: {{ args[2] | default("ask me where to put the skill before writing any files") }}
- Additional focus areas (if any): $@[4:]

## Phase 1 — Research (verify; never assume)

1. Collect sources with provenance. Trust order: official docs >
   machine-readable spec (OpenAPI/JSON Schema) > changelog/release notes >
   code examples > blog posts. Record each source's URL and access date.
   If multiple copies of the same source tree or docs exist on disk, prefer
   the canonical checkout and state in the report how you distinguished them.

2. Cover, at minimum: authentication/authorization; core resources and
   endpoints; request/response shapes with exact field names and types;
   error codes and error-message formats; rate limits; pagination;
   idempotency/retry behavior; and the API version researched. Include
   anything listed under "Additional focus areas" above.
3. If sandbox credentials or a public endpoint are available, make at least
   one live call per core operation and record the actual response.
   Otherwise, mark every fact as docs-only.
4. List what you could not verify. Never fill a gap from memory or analogy.

## Phase 2 — Author the skill

1. Name the skill directory in kebab-case after the API (e.g. `stripe-api`).
2. `SKILL.md`: a trigger-rich description ("Use when writing code against
   the X API…"), a short workflow, and an index of the reference files.
   Keep it lean — details live in references.
3. `references/`: one file per topic from Phase 1 step 2. Every fact carries
   its source URL and verified-on date; note the API version at the top.
4. Include transformed examples per topic: a happy-path call, a robust
   variant (retries, error handling), and one anti-pattern with the
   corrected version.
5. Security: record auth *patterns* (header shapes, env-var names) only.
   Never write keys, tokens, or credentials into any file.
6. End with an "Open Gaps" section listing everything from Phase 1 step 4.

## Phase 3 — Report

Return, in this order:

1. **Summary** — what the API is and what the skill covers.
2. **Changes Made** — files created, with paths.
3. **Validation Results** — which facts are live-verified vs docs-only, plus the source list.
4. **Open Gaps** — unverified items and why.

Do not modify any other files in the project.
