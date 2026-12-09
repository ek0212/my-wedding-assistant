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
- Setup docs for optional connectors in `schema/tool-connections.md`.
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
repo files. Obsidian is optional if you want to browse the Markdown wiki
yourself.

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
- connector scope, if you want Gmail, Google Drive, Spotify, or other source
  sync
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
- voice memo transcripts
- meeting notes
- layout sketches
- mood-board images
- playlist notes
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

### Connectors

Ask:

```text
Help me connect wedding-relevant tools for this vault.
Use schema/tool-connections.md.
```

The agent should use available platform connectors for wedding-relevant sources.
Useful examples include Gmail for vendor threads, Google Drive for shared files,
and Spotify for playlist work. If connectors are missing, the agent should ask
you to connect them through your agent platform or export files into
`raw/unprocessed/`.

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

### Seating Chart And Place Cards

Drop your guest list, such as a Zola or The Knot export or your own
spreadsheet, into `raw/unprocessed/`. Add any
allergy or meal notes guests sent you.

Ask:

```text
Use .agents/skills/seating-chart-and-place-cards/SKILL.md.
First, ask me anything you need for an accurate layout, such as room size,
table shape and size, where the dance floor and bar go, and who needs special
seating.
Match my guest list in raw/unprocessed/ with the meals and allergies I give
you. Keep only guests who are attending.
Ask me how many tables we have and how many seats each holds. Keep couples and
families together. Show me the table assignments first.
Then ask me whether I'm printing at home or at a print shop, what size I want
the seating chart, and which card stock I want for place cards. Make the seating
chart PDF with each guest's meal and any allergy, and place cards with each
guest's name and table number, sized to what I choose.
```

The agent should flag unmatched names and missing meals before building, then
render and check both PDFs.

### Trivia Night

Write your own questions. The agent builds the deck.

Ask:

```text
Use .agents/skills/trivia-night-deck/SKILL.md.
Make a trivia deck for our [welcome party] that I can open in Google Slides.
Use these questions and answers: [paste]. Give each question a question slide
and an answer reveal slide, with image placeholders I can swap for our photos.
Use [colors] and keep it to [N] slides.
```

The agent should return an editable `.pptx`. Upload it to Google Drive, open it
with Google Slides, and choose File, then Save as Google Slides.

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
