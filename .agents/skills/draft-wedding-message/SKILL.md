---
name: draft-wedding-message
description: Draft wedding-related messages. Use for vendor emails, venue questions, guest reminders, family asks, wedding-party notes, and legal/admin message drafts.
---

Draft only. User sends.

## Inputs

- Recipient and channel.
- Goal of message.
- Relevant wiki facts.
- Open questions.
- Tone preference.

## Workflow

1. Search relevant wiki pages before drafting.
2. Confirm unresolved asks and facts already known.
3. Draft for channel:
   - Vendor or venue: concise context, exact asks, deadlines, attachments noted.
   - Guest: friendly, clear links, deadline, one call to action.
   - Family or wedding party: person-specific tasks and dates.
   - Legal or admin: factual, careful, placeholders for unknowns.
4. Do not include repo internals unless user asks.
5. Do not send.
6. If message reveals a new task, update `wiki/planning/todo.md`.

## Safety

Ask before drafting around legal commitments, money commitments, contract
acceptance, cancellation, or sensitive guest issues when facts are missing.

## Output

Return copy-paste-ready draft plus any assumptions or missing facts.
