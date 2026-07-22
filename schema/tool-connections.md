# Tool Connections

Use this when user wants Gmail, Google Drive, Docs, Sheets, or file sync.

## Principle

The repo does not store credentials. The agent platform handles connection.

## Setup Flow

1. Ask user which agent platform they are using: Codex, Claude Code, or other.
2. Inspect available tools.
3. If Gmail tool exists, ask for wedding-specific scope:
   - planning email account
   - label
   - sender names
   - vendor names
   - search terms
   - date range
4. If Drive tool exists, ask for wedding-specific scope:
   - folder URL or name
   - key file names
   - Sheets, Docs, PDFs, or image folders
5. If connector is missing, tell user to enable Gmail or Drive integration in
   their agent platform.
6. If platform cannot connect, ask user to export relevant files into
   `raw/unprocessed/`.

## Safety

- Never ask for passwords, OAuth tokens, API keys, cookies, or recovery codes.
- Never sync entire mailbox or Drive by default.
- Hydrate only wedding-relevant search results.
- Store durable source map in `wiki/documents/source-map.md`.
- Keep unrelated email and Drive content out of repo.

## Useful Queries

Start narrow:

- vendor or venue names
- planning email address
- wedding date
- words like `contract`, `invoice`, `proposal`, `RSVP`, `room block`,
  `guest list`, `menu`, `timeline`

Broaden only when narrow queries miss expected files.
