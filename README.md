# My Wedding Assistant

Blank wedding command-center repo for people planning a wedding with a coding
agent such as Codex, Claude Code, or another repo-aware assistant.

It is not a wedding app. It is a local, editable vault that gives an agent a
clear place to put notes, decisions, vendor details, guest logistics, documents,
and next actions.

This template was inspired by planning a real wedding with an agent-maintained
second brain. No private wedding details or anonymized examples are included.

## What This Is

My Wedding Assistant keeps one reliable planning system:

```text
new notes, emails, PDFs, exports, screenshots
  -> raw/unprocessed/
  -> reviewed by you or your agent
  -> useful summaries in wiki/
  -> original sources preserved in raw/processed/
  -> task tracker, decisions, and index updated
```

Use it to:

- collect messy wedding material
- keep one task tracker
- draft guest, vendor, and family messages
- track decisions that may go stale
- prepare questions for venues and vendors
- keep Gmail and Drive findings tied back to source files
- run daily curation so dropped-in material becomes useful

## See It Working

The [examples](examples/README.md) folder contains a fictional demo wedding,
simulated agent sessions, and screenshot-style walkthroughs.

[![Demo command center screenshot](examples/screenshots/command-center.svg)](examples/README.md)

Use these examples to see how a messy venue email or meeting transcript becomes
tasks, vendor state, decisions, and a draft reply.

## Visual Overview

Click any diagram to open its Excalidraw source.

[![My Wedding Assistant capability map](attachments/diagrams/capability-map.svg)](attachments/diagrams/capability-map.excalidraw)

The repo gives an agent one command center for tasks, sources, vendors, people,
events, style, documents, and decisions.

[![Source material to wedding command center flow](attachments/diagrams/source-flow.svg)](attachments/diagrams/source-flow.excalidraw)

Emails, Drive files, transcripts, meeting notes, PDFs, exports, and notes start
as source material. The agent preserves originals, updates useful wiki pages,
and keeps current tasks visible.

[![Agent operating loop](attachments/diagrams/agent-loop.svg)](attachments/diagrams/agent-loop.excalidraw)

The agent can organize, draft, and maintain the vault. You still approve sending,
booking, paying, and final decisions.

## Quick Start

For feature overview and first-run prompts, see [QUICKSTART.md](QUICKSTART.md).

1. Copy this repo into a new private or public folder.
2. Open the folder in Codex, Claude Code, or another agent that can read repo files.
3. Ask:

```text
Set up this My Wedding Assistant vault for my wedding.
Read AGENTS.md, then use .agents/skills/bootstrap-wedding-vault/SKILL.md.
Ask the required setup questions before editing.
```

4. Add source material to `raw/unprocessed/`.
5. Ask your agent to process the inbox.
6. Run the daily curation automation from `.agents/automations/daily-curation.md`.

## Agent Support

- `AGENTS.md` is the main contract for Codex and other OpenAI-style coding agents.
- `CLAUDE.md` tells Claude Code to use the same contract and skills.
- `.agents/skills/` contains portable Markdown workflows.
- `.agents/automations/daily-curation.md` contains a scheduler-neutral prompt.

The repo is tool-neutral by design. If your agent has Gmail or Google Drive
connectors, it should use them. If it does not, it should ask you to connect
them or export files into `raw/unprocessed/`.

## Connect Gmail And Drive

Ask your agent:

```text
Help me connect Gmail and Google Drive for this wedding vault.
Use schema/tool-connections.md and do not ask me to paste passwords, OAuth
tokens, or API keys into chat.
```

Expected setup:

- Gmail for vendor emails, guest replies, travel confirmations, and contracts.
- Google Drive for guest lists, contracts, mood boards, venue files, and exports.
- Local raw files when connectors are unavailable.

## Privacy Choice

Default mode keeps wedding files in normal tracked folders. During setup, the
agent should ask whether you want private mode for guest lists, contracts, legal
documents, email exports, and payment records.

Private mode routes sensitive working files into ignored `private/`.

## Core Folders

```text
raw/unprocessed/   new source material
raw/processed/     reviewed originals
wiki/              maintained wedding command center
schema/            operating model and setup docs
.agents/           portable skills and automations
attachments/       supporting files linked from sources or wiki pages
```

## Blank Wiki

The starter wiki uses broad categories:

- `planning`
- `people`
- `places`
- `vendors`
- `events`
- `style`
- `documents`
- `decisions`
- `archive`

No budget category is included by default. Add one only if you want money
tracking as a first-class planning area.

## First Useful Outcome

After setup, you should be able to ask:

```text
What should we work on next?
```

The agent should return urgent tasks, missing source material, stale decisions,
and concrete next actions. It should also update the repo when new durable
facts, decisions, or tasks appear.
