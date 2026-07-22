# Quickstart

Use My Wedding Assistant as a wedding command center that a repo-aware agent can
maintain with you.

## What You Get

- One task tracker in `wiki/planning/todo.md`.
- One wedding index in `wiki/index.md`.
- Broad planning hubs for people, places, vendors, events, style, documents, and
  decisions.
- Raw source inbox in `raw/unprocessed/`.
- Reviewed source archive in `raw/processed/`.
- Portable agent workflows in `.agents/skills/`.
- Daily curation prompt in `.agents/automations/daily-curation.md`.
- Setup docs for Gmail and Google Drive in `schema/tool-connections.md`.
- Optional private file routing documented in `schema/privacy-options.md`.
- Fictional demo sessions and screenshots in `examples/`.

## See It Working

Open [examples/README.md](examples/README.md) for a fictional wedding demo with:

- simulated setup session
- vendor email ingest
- meeting transcript ingest
- "what next" planning answer
- vendor reply draft
- screenshot-style walkthroughs

## First Setup

Open this repo in Codex, Claude Code, or another agent that can read and edit
repo files.

Ask:

```text
Set up this My Wedding Assistant vault for my wedding.
Read AGENTS.md, then use .agents/skills/bootstrap-wedding-vault/SKILL.md.
Ask the required setup questions before editing.
```

The agent should ask for:

- wedding name or couple names
- wedding date or target season
- venue, city, or planning location
- planning stage
- privacy preference
- Gmail scope, if you want email sync
- Google Drive folder, if you want Drive sync
- whether to run daily curation

## Core Features

### Command Center

Use `wiki/index.md` as home base. It links to the task tracker, timeline,
decisions, source map, and planning hubs.

Ask:

```text
What should we work on next?
```

The agent should check current tasks, decisions, pending source files, and dates.

### Task Tracker

Use `wiki/planning/todo.md` as the only task tracker.

Tasks should include:

- status
- due timing
- owner
- task
- next action

### Source Inbox

Drop new material into `raw/unprocessed/`:

- vendor emails
- proposals
- screenshots
- guest-list exports
- contracts
- planning notes
- meeting notes
- PDFs

Ask:

```text
Process the wedding source inbox.
```

The agent should preserve the source, update useful wiki pages, update tasks,
and move reviewed non-private files to `raw/processed/`.

### Decisions

Use `wiki/decisions/decisions.md` to track confirmed, pending, and superseded
choices.

This keeps old plans from resurfacing after you change direction.

### Gmail And Drive

Ask:

```text
Help me connect Gmail and Google Drive for this wedding vault.
Use schema/tool-connections.md.
```

The agent should use available platform connectors. If connectors are missing,
it should ask you to connect them through your agent platform or export files
into `raw/unprocessed/`.

Do not paste passwords, OAuth tokens, API keys, cookies, or recovery codes into
chat.

### Daily Curation

Use `.agents/automations/daily-curation.md` as ready-to-run daily maintenance.

The daily pass should:

- process new source files
- update tasks
- flag overdue and near-term items
- check stale decisions
- update affected wiki pages
- log what changed

### Message Drafting

Ask the agent to draft, not send:

```text
Draft a vendor reply asking for missing package details.
```

or:

```text
Draft a guest reminder using the current RSVP and travel info.
```

The agent should use `.agents/skills/draft-wedding-message/SKILL.md` and local
wiki facts.

## Useful Agent Prompts

```text
What is urgent this week?
```

```text
What are we waiting on from vendors?
```

```text
Turn this email into tasks and update the wiki.
```

```text
What decisions might be stale?
```

```text
Draft a short message for my family with what each person needs to do.
```

## Privacy

Default mode keeps files in normal repo folders.

Private mode routes sensitive working files into ignored `private/`. Use private
mode for guest lists, contracts, legal documents, payment records, addresses,
phone numbers, travel confirmations, or email exports when you do not want those
tracked in git.

Ask:

```text
Should this vault use private mode for sensitive files?
```

## After Setup

Add source material, run inbox processing, then use the command center as the
single source for next actions.
