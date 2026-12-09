---
name: ingest-wedding-source
description: Process wedding source material into the command center. Use for notes, emails, PDFs, contracts, guest exports, Drive files, screenshots, transcripts, playlist notes, layout sketches, mood-board images, and pasted planning dumps.
---

Preserve source first. Curate only durable planning state.

## Inputs

- Source files in `raw/unprocessed/`, or user-approved connector results.
- Privacy mode choice from setup.
- Existing wiki pages and task tracker.

## Workflow

1. Inspect source filename, origin, and sensitivity.
2. If source should be private under chosen mode, move or keep working copy under
   `private/` and summarize only approved non-sensitive facts in `wiki/`.
3. Read relevant source.
4. Extract decisions, tasks, dates, owners, vendors, people, places, documents,
   open questions, and contradictions.
5. Search `wiki/` for the best existing page.
6. Update `wiki/planning/todo.md` for real actions.
7. Update topic page with concise durable facts.
8. Update `wiki/decisions/decisions.md` when source confirms or changes a
   choice.
9. Move reviewed non-private source to `raw/processed/`.
10. Add processed source path to affected page frontmatter or `Sources` section.
11. Update `wiki/index.md` only when navigation changes.

## Source Types

- Emails: capture sender, date, ask, answer, next action, and attachments.
- Contracts: capture parties, date, deliverables, deadlines, payments, approval
  questions, and review status.
- Guest lists: capture counts, missing info, RSVP gaps, and follow-up tasks.
- Vendor files: capture package, price if present, inclusions, exclusions,
  dependencies, and next ask.
- Notes: capture only durable facts and decisions.

## Do Not

- Rewrite raw sources.
- Delete source material.
- Guess missing names, dates, prices, or commitments.
- Treat marketing copy as confirmed pricing or availability.
- Send any reply.

## Output

- source files processed
- pages updated
- tasks added or changed
- decisions added or changed
- files moved
- open questions
