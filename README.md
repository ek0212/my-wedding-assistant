# My Wedding Assistant

Blank wedding command center for planning with Codex, Claude Code, or another
repo-aware agent.

This is not a wedding app. It is a local vault for notes, source files,
decisions, vendor state, guest logistics, documents, drafts, and next actions.
No private wedding details or anonymized examples are included.

## What This Is

One planning loop:

```text
source files -> raw/unprocessed/ -> wiki/ updates -> raw/processed/
```

Use it to:

- collect emails, PDFs, exports, screenshots, and notes
- maintain one task tracker and decision log
- draft guest, vendor, and family messages
- build a printable seating chart and place cards from a guest export
- build a trivia night deck for Google Slides or PowerPoint
- work with optional connectors such as Gmail, Google Drive, and Spotify
- preserve sources while keeping summaries useful
- run daily curation on new material

## See It Working

[examples](examples/README.md) contains fictional demo data, simulated agent
sessions, and walkthroughs.

[![Demo command center screenshot](examples/screenshots/command-center.svg)](examples/README.md)

## Diagrams

[![My Wedding Assistant capability map](attachments/diagrams/capability-map.svg)](attachments/diagrams/capability-map.excalidraw)

[![Source material to wedding command center flow](attachments/diagrams/source-flow.svg)](attachments/diagrams/source-flow.excalidraw)

[![Agent operating loop](attachments/diagrams/agent-loop.svg)](attachments/diagrams/agent-loop.excalidraw)

[![Seating chart, place card, and trivia deck workflows](attachments/diagrams/feature-workflows.svg)](attachments/diagrams/feature-workflows.excalidraw)

## Quick Start

See [QUICKSTART.md](QUICKSTART.md) for first-run prompts and feature overview.

1. Copy repo into a private or public folder.
2. Open folder in Codex, Claude Code, or another repo-aware agent. Obsidian is
   optional if you want a Markdown-native view.
3. Ask:

```text
Set up this My Wedding Assistant vault for my wedding.
Read AGENTS.md, then use .agents/skills/bootstrap-wedding-vault/SKILL.md.
Ask the required setup questions before editing.
```

4. Add source material to `raw/unprocessed/`.
5. Ask agent to process inbox or run `.agents/automations/daily-curation.md`.

## Key Files

- `AGENTS.md`: main agent contract
- `CLAUDE.md`: Claude Code entrypoint
- `.agents/skills/`: portable wedding workflows
- `.agents/automations/daily-curation.md`: recurring curation prompt
- `schema/tool-connections.md`: connector guidance

## Folders

- `raw/unprocessed/`: new source material
- `raw/processed/`: reviewed originals
- `wiki/`: maintained command center
- `schema/`: operating rules and setup docs
- `.agents/`: skills and automations
- `attachments/`: linked supporting files

Typical sources include vendor emails, Drive files, guest-list exports, voice
memo transcripts, meeting notes, contracts, playlist notes, layout sketches,
mood-board images, and screenshots.

## Safety

Agent can organize, draft, and maintain vault state. You still approve sending,
booking, paying, deleting sources, and final wedding decisions.

Setup asks whether sensitive files should live in ignored `private/`. Sensitive
examples include guest lists, contracts, legal documents, email exports, payment
records, IDs, addresses, and phone numbers.
