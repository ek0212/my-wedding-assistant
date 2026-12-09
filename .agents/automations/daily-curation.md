---
name: Daily Wedding Curation
schedule: daily
skill: .agents/skills/daily-curation/SKILL.md
---

# Daily Wedding Curation

Run from repo root.

## Prompt

Run daily curation for My Wedding Assistant.

Use `AGENTS.md` as root contract and `.agents/skills/daily-curation/SKILL.md`
as workflow. Check `raw/unprocessed/`, process a modest batch of source
material, update `wiki/planning/todo.md`, update affected wiki pages, move
reviewed non-private sources to `raw/processed/`, update `wiki/index.md` when
navigation changes, and append meaningful work to `wiki/log.md`.

Flag overdue and near-term tasks using current date. If source tools such as
Gmail, Google Drive, or Spotify are connected, check only wedding-relevant
threads, files, playlists, or media requested by the user or listed in setup
docs. If tools are unavailable, state that connector sync was skipped and
continue from local files.

Do not send messages, book anything, pay anything, delete sources, finalize
decisions, or make broad taxonomy changes without user approval.
