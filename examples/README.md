# Examples

Fictional demo pack showing how My Wedding Assistant works.

No real wedding details, private emails, or real Codex session logs are included.
The sessions are simulated examples that show the kind of work a repo-aware
agent can do after reading this template.

## See It Working

![Codex or Claude Code session screenshot](screenshots/codex-claude-session.svg)

![Command center screenshot](screenshots/command-center.svg)

![Source inbox screenshot](screenshots/source-inbox.svg)

![Task tracker screenshot](screenshots/task-tracker.svg)

![Vendor draft screenshot](screenshots/vendor-draft.svg)

## Demo Wedding

`demo-wedding/` uses a fictional couple, venue, vendor, and planning notes.

Use it to see the before-and-after pattern:

- `raw/unprocessed/` contains messy input material.
- `raw/processed/` contains reviewed sources.
- `wiki/` contains the curated command-center state after agent processing.

## Simulated Sessions

- [01 - Bootstrap](sessions/01-bootstrap.md)
- [02 - Ingest Vendor Email](sessions/02-ingest-vendor-email.md)
- [03 - Ingest Meeting Notes](sessions/03-ingest-meeting-notes.md)
- [04 - What Next](sessions/04-what-next.md)
- [05 - Draft Vendor Reply](sessions/05-draft-vendor-reply.md)

Each session shows:

- user prompt
- agent workflow
- files changed
- final output
- why it matters

## Try It

Copy one file from `demo-wedding/raw/unprocessed/` into your own
`raw/unprocessed/`, then ask:

```text
Process the wedding source inbox.
```

The agent should preserve the source, update the task tracker, update relevant
wiki pages, and move reviewed non-private files to `raw/processed/`.
