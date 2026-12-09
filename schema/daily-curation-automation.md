# Daily Curation Automation

Scheduler-neutral definition for a daily wedding command-center pass.

## Purpose

Run once per day to:

- process new source material
- update current tasks
- flag overdue and near-term actions
- record stale decisions
- improve links and index entries
- log what changed

## Prompt

```text
Run daily curation for My Wedding Assistant.

Use AGENTS.md as root contract and .agents/skills/daily-curation/SKILL.md as
workflow. Check raw/unprocessed/, process a modest batch of source material,
update wiki/planning/todo.md, update affected wiki pages, move reviewed
non-private sources to raw/processed/, update wiki/index.md when navigation
changes, and append meaningful work to wiki/log.md.

Flag overdue and near-term tasks using current date. If source tools such as
Gmail, Google Drive, or Spotify are connected, check only wedding-relevant
threads, files, playlists, or media requested by the user or listed in setup
docs. If tools are unavailable, state connector sync was skipped and continue
from local files.

Do not send messages, book anything, pay anything, delete sources, finalize
decisions, or make broad taxonomy changes without user approval.
```

## Expected Outcomes

- New source processed.
- Task tracker updated.
- Current wiki pages improved.
- No-op logged when inbox is empty but checks ran.
- Connector skips or failures clearly reported.

## Schedule

Daily at a quiet time. Weekly is fine for slower planning phases.
