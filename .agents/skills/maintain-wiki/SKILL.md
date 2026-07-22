---
name: maintain-wiki
description: Clean and repair the wedding wiki. Use for stale references, duplicate pages, broken links, index cleanup, category review, and durable Markdown hygiene.
---

Keep wiki reliable without turning maintenance into redesign.

## Workflow

1. Read `AGENTS.md`, `schema/wiki-schema.md`, `schema/category-map.md`, and
   `wiki/index.md`.
2. Search for duplicate or near-duplicate page titles.
3. Check `wiki/index.md` for missing important pages.
4. Check task mirrors against `wiki/planning/todo.md`.
5. Check decision mirrors against `wiki/decisions/decisions.md`.
6. Search for stale placeholders, broken wikilinks, empty starter pages, and
   source-less claims.
7. Patch small issues directly.
8. Record broad reorganization recommendations in `wiki/log.md` instead of
   moving many files without approval.

## Bias

- Update existing pages before creating new pages.
- Link related pages instead of duplicating text.
- Keep category names broad.
- Preserve source notes.
- Remove volatile setup history from durable docs.

## Verify

- Re-read changed sections.
- Run targeted `rg` stale-reference checks.
- Run `git diff --check`.

## Output

Changed files, remaining stale risks, and checks run.
