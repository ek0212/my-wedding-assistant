---
name: bootstrap-wedding-vault
description: Set up a blank My Wedding Assistant repo for a real wedding. Use on first run, repo initialization, category adaptation, privacy choice, and connector setup planning.
---

Turn blank template into user's wedding command center.

## Ask First

Ask concise questions before editing:

- couple or project name
- wedding date or target season
- ceremony and reception location, if known
- planning stage
- preferred task status labels, or accept defaults
- whether guest lists, contracts, legal docs, email exports, payment records,
  addresses, and travel confirmations should route to ignored `private/`
- Gmail account or label/query to use for wedding mail, if connector exists
- Drive folder or folder name to use for wedding files, if connector exists
- whether daily curation should be configured now

If user wants to skip details, keep placeholders and continue.

## Setup Steps

1. Read `AGENTS.md`, `README.md`, `schema/category-map.md`,
   `schema/privacy-options.md`, and `schema/tool-connections.md`.
2. Update `wiki/index.md` with known wedding name and top links.
3. Initialize `wiki/planning/todo.md` with setup tasks and any user-provided
   deadlines.
4. Initialize `wiki/decisions/decisions.md` with known confirmed choices.
5. Add known people, places, vendors, events, style, and documents to starter
   pages only when user provided facts.
6. If privacy mode is enabled, create `private/` locally and store sensitive
   working files there.
7. If Gmail or Drive connectors exist, test narrow access only after user points
   to account, labels, folders, or search terms.
8. Add first `wiki/log.md` entry describing setup choices and open questions.

## Do Not

- Invent wedding details.
- Pull emails or Drive files broadly without a wedding-specific target.
- Ask user to paste credentials.
- Delete starter pages during bootstrap.
- Create budget category unless user asks.

## Output

Return:

- what was initialized
- open setup questions
- connector status
- privacy mode selected
- next three useful actions
