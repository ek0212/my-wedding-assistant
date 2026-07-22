# Privacy Options

My Wedding Assistant supports normal mode and private mode.

## Normal Mode

Use standard repo folders for wedding files:

- `raw/unprocessed/`
- `raw/processed/`
- `wiki/`
- `attachments/`

Good when repo is private and user wants simplest workflow.

## Private Mode

Use ignored `private/` for sensitive working files.

Examples:

- guest lists
- contracts
- legal documents
- payment records
- travel confirmations
- email exports
- addresses and phone numbers
- IDs or passport details

Curated pages can still store non-sensitive summaries and tasks.

## Setup Question

Ask:

```text
Do you want sensitive wedding files routed to ignored private/?
Examples: guest lists, contracts, legal docs, email exports, payment records,
travel confirmations, addresses, and phone numbers.
```

## Rule

Changing privacy mode later requires user approval.
