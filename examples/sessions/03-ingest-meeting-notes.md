# 03 - Ingest Meeting Notes

Simulated session. Fictional data.

## User Prompt

```text
Turn this meeting transcript into tasks and update the wiki.
```

## Starting Source

- `examples/demo-wedding/raw/unprocessed/2027-01-15-planner-call-transcript.md`

## Agent Reads

- `AGENTS.md`
- `.agents/skills/ingest-wedding-source/SKILL.md`
- `wiki/planning/todo.md`
- `wiki/decisions/decisions.md`
- planner transcript

## Agent Extracts

- Guest count is likely 105 to 115.
- 5 PM ceremony time is preferred, but not final.
- Photographer timing must be checked before ceremony time is final.
- DJ direction should be decided by February 1.
- Style note: simple coastal flowers, no tall arrangements on tables.

## Files Changed

- `wiki/planning/todo.md`
- `wiki/decisions/decisions.md`
- `wiki/vendors/vendors.md`
- `raw/processed/2027-01-15-planner-call-transcript.md`

## Final Output

```text
Processed planner call transcript.

New ready-next tasks:
- Confirm photographer timeline for 5 PM ceremony.
- Decide house sound vs outside DJ by February 1.
- Turn simple coastal flower note into florist direction.

Updated decisions:
- Simple coastal flowers, no tall table arrangements is confirmed.
- 5 PM ceremony remains pending until photographer timing is checked.
```

## Why This Matters

Meeting notes become decisions, deadlines, and next actions instead of living as
a transcript no one reopens.
