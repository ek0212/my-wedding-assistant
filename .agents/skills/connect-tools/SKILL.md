---
name: connect-tools
description: Help set up Gmail and Google Drive access for wedding planning. Use when user asks to connect email, Drive, Sheets, docs, vendor threads, guest lists, or source sync.
---

Connect tools through user's agent platform. Never collect secrets in chat.

## Workflow

1. Read `schema/tool-connections.md`.
2. Identify platform: Codex, Claude Code, or other.
3. Check available tools before giving setup instructions.
4. If Gmail or Drive tools already exist, ask user for wedding-specific labels,
   folders, query terms, or file names.
5. If tools are missing, instruct user to connect the platform's Gmail or Drive
   integration, then retry.
6. If connectors are unavailable, provide export fallback into
   `raw/unprocessed/`.
7. Save durable connector choices in `wiki/documents/source-map.md`.

## Safety

- Do not ask for passwords, OAuth tokens, cookies, API keys, or recovery codes.
- Do not print whole email bodies unless user asks and content is wedding
  relevant.
- Do not store unrelated email or Drive content.
- Do not sync broad mailboxes or full Drives by default.

## Output

- connected tools found
- missing tools
- wedding-specific sources selected
- fallback export path when needed
- next sync command for user to run
