# My Wedding Assistant Agent Contract

This repo is a blank wedding command center. Preserve sources, curate durable
planning state, and keep next actions visible.

## Source Of Truth

- `wiki/index.md` is main navigation.
- `wiki/planning/todo.md` is canonical task tracker.
- `wiki/decisions/decisions.md` tracks choices, rationale, and stale checks.
- `schema/` contains durable operating rules.
- `.agents/skills/` contains task workflows.
- `.agents/automations/` contains recurring workflow definitions.
- `raw/unprocessed/` is source inbox.
- `raw/processed/` is reviewed source archive.
- `private/` is optional ignored storage for sensitive working files.

Always inspect current files before relying on summaries.

## Startup

For setup, planning, curation, or "what is next":

1. Read `wiki/index.md`.
2. Read `wiki/planning/todo.md`.
3. Read `wiki/decisions/decisions.md`.
4. Check `raw/unprocessed/` for new source material.
5. Flag overdue and near-term tasks using current date.
6. Lead with urgent next actions.

If repo has not been initialized for a real wedding, use
`.agents/skills/bootstrap-wedding-vault/SKILL.md`.

## Knowledge Lifecycle

- Preserve raw source wording and filenames.
- Curate useful facts into `wiki/`.
- Move reviewed non-private source files from `raw/unprocessed/` to
  `raw/processed/`.
- Cite processed source paths in curated pages.
- Update `wiki/index.md` when navigation changes.
- Update `wiki/log.md` after meaningful curation.
- Prefer updating existing pages over creating near-duplicates.

## Task Rules

- `wiki/planning/todo.md` is only task tracker.
- Every active task needs owner, status, due timing, and next action.
- Use allowed statuses: `Not started`, `In progress`, `Waiting`, `Blocked`,
  `Need to book`, `Need to send`, `Done`, `N/A`.
- Mark stale or superseded tasks instead of deleting them unless user approves
  cleanup.

## Tool Connections

Use available Gmail and Google Drive tools when user asks for email, Drive,
Sheets, vendor threads, guest lists, contracts, travel confirmations, or source
sync. If tools are unavailable, ask user to connect them or export files into
`raw/unprocessed/`.

Never ask user to paste passwords, OAuth tokens, API keys, or session cookies.

## Privacy Mode

During bootstrap, ask whether sensitive files should go to ignored `private/`.
Sensitive examples: guest lists, contracts, legal documents, email exports,
payment records, IDs, travel confirmations, addresses, phone numbers.

If user chooses normal mode, store files in standard repo paths. Still avoid
printing secrets or credentials.

## Approval Boundaries

Ask before:

- sending any message
- booking, purchasing, paying, or committing money
- deleting source material
- changing privacy mode
- making broad taxonomy changes
- finalizing legal, vendor, playlist, guest-list, or ceremony decisions

Drafts, summaries, task updates, source ingest, and wiki maintenance can proceed
without extra approval.

## Writing

- Be direct and practical.
- Keep user-facing wedding outputs copy-paste-ready.
- Use plain bullets for family or vendor messages.
- Avoid tables in texts meant for SMS or WhatsApp.
- Keep durable docs stable. Avoid "currently" and temporary investigation notes.

## Verify

Before reporting completion:

- Re-read changed sections.
- Search for stale old names or conflicting task state.
- Run `git diff --check`.
- Report changed files and blocked checks.
