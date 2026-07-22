# 02 - Ingest Vendor Email

Simulated session. Fictional data.

## User Prompt

```text
Process the wedding source inbox.
```

## Starting Source

- `examples/demo-wedding/raw/unprocessed/2027-01-12-harbor-loft-email.md`

## Agent Reads

- `AGENTS.md`
- `.agents/skills/ingest-wedding-source/SKILL.md`
- `wiki/planning/todo.md`
- `wiki/vendors/vendors.md`
- source email

## Agent Extracts

- Harbor Loft is holding the Harbor Room for June 14, 2027.
- Included items: tables, chairs, house linens, basic glassware, standard setup.
- Ceremony chairs can move to dinner layout during cocktail hour if guest count
  stays below 120.
- Harbor Loft needs estimated guest count, preferred ceremony start time, and DJ
  direction.
- Outside DJ needs insurance and equipment list before load-in timing can be
  confirmed.

## Files Changed

- `wiki/planning/todo.md`
- `wiki/vendors/vendors.md`
- `wiki/documents/source-map.md`
- `raw/processed/2027-01-12-harbor-loft-email.md`

## Final Output

```text
Processed Harbor Loft email.

Added urgent task:
- Reply with guest-count range, preferred ceremony time, and DJ direction.

Added vendor state:
- Harbor Loft is holding the Harbor Room.
- Venue includes tables, chairs, house linens, glassware, and standard setup.
- Outside DJ needs insurance and equipment list before load-in timing.
```

## Why This Matters

The email does not stay buried in an inbox. It becomes a task, vendor state, and
source-backed planning fact.
