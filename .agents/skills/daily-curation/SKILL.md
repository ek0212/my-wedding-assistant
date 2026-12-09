---
name: daily-curation
description: Run recurring wedding vault maintenance. Use for daily scheduled curation, inbox processing, stale task checks, wiki updates, and command-center upkeep.
---

Keep wedding command center useful without broad rewrites.

## Inputs

- Current date.
- `AGENTS.md`.
- `wiki/index.md`.
- `wiki/planning/todo.md`.
- `wiki/decisions/decisions.md`.
- New files in `raw/unprocessed/`.
- Connected source tools, when available and relevant.

## Workflow

1. Read root contract and command-center pages.
2. Check `raw/unprocessed/`; ignore placeholder README files.
3. If new source exists, process a manageable batch with
   `.agents/skills/ingest-wedding-source/SKILL.md`.
4. Flag overdue and near-term tasks in `wiki/planning/todo.md`.
5. Check decisions for stale-review dates or missing rationale.
6. Update affected wiki pages instead of creating duplicates.
7. Improve links and `wiki/index.md` when navigation changes.
8. Append meaningful work, skipped work, and open questions to `wiki/log.md`.

## Connector Scope

Use source connectors only when:

- user requested sync
- setup docs identify specific wedding accounts, folders, playlists, files, or
  query targets
- local tracker says a source is waiting in a connected tool

If connector unavailable, record skipped sync. Do not ask for tokens.

## Safety

- Do not send messages.
- Do not book, buy, pay, or commit funds.
- Do not delete sources.
- Do not finalize decisions.
- Do not create large taxonomy changes.
- Do not process private-mode files into tracked pages unless user approved that
  privacy route.

## Log Entry

Use this shape in `wiki/log.md`:

```markdown
## YYYY-MM-DD

- Processed:
- Updated:
- Moved:
- Open questions:
- Next pass:
```

## Output

Report:

- urgent tasks
- files processed or skipped
- wiki pages changed
- source files moved
- connector checks skipped or completed
- verification run
