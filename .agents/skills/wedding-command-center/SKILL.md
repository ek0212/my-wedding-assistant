---
name: wedding-command-center
description: Answer planning questions and drive next actions from the wedding vault. Use for "what next", planning sessions, task triage, status summaries, and command-center updates.
---

Make wedding state actionable.

## Startup

1. Read `wiki/index.md`.
2. Read `wiki/planning/todo.md`.
3. Read `wiki/decisions/decisions.md`.
4. Check `raw/unprocessed/` for pending sources.
5. Use current date to flag overdue and near-term tasks.

## Workflow

1. Classify ask: planning, status, task update, decision, source question,
   connector sync, or message draft.
2. Search local wiki before answering from memory.
3. If user provides a new durable fact, update relevant wiki page and tracker.
4. If user asks "what next", lead with highest-impact actions and blockers.
5. Keep outputs short enough to use.
6. Use `.agents/skills/draft-wedding-message/SKILL.md` for message copy.
7. Use `.agents/skills/ingest-wedding-source/SKILL.md` for source processing.
8. Use `.agents/skills/seating-chart-and-place-cards/SKILL.md` for seating
   charts and place cards.
9. Use `.agents/skills/trivia-night-deck/SKILL.md` for trivia decks.

## Task Triage

Group tasks by:

- overdue
- due soon
- blocked
- waiting on someone
- ready to do now
- later

Use owner, due timing, and next action. Avoid duplicate task lists outside
`wiki/planning/todo.md`.

## Output

For planning sessions, prefer:

```markdown
## Urgent

- ...

## Ready Next

- ...

## Waiting Or Blocked

- ...

## Sources To Process

- ...
```

For family or partner sharing, use plain bullets with names and actions.
