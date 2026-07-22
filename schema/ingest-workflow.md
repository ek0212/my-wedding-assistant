# Ingest Workflow

Use when turning source material into wedding planning state.

## Source Path

```text
raw/unprocessed/
  -> review
  -> wiki updates
  -> raw/processed/
```

Private mode may route source files to ignored `private/` instead.

## Steps

1. Identify source type and sensitivity.
2. Read source.
3. Search `wiki/` for matching pages.
4. Extract durable facts:
   - task
   - decision
   - date
   - owner
   - vendor or person
   - location
   - document
   - open question
   - contradiction
5. Update `wiki/planning/todo.md` for actions.
6. Update topic page for current state.
7. Update `wiki/decisions/decisions.md` for choices.
8. Move reviewed non-private source to `raw/processed/`.
9. Cite source path.
10. Log meaningful work in `wiki/log.md`.

## Raw-Only Sources

Some files are worth preserving but not curating. Move reviewed non-private
raw-only files to `raw/processed/` and log why no wiki update was needed.

## Guardrails

- Do not delete original source.
- Do not create tasks from vague ideas unless there is a next action.
- Do not treat old source as current when a newer decision conflicts.
- Do not finalize choices; record them as pending unless user confirms.
