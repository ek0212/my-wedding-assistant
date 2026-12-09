# Setup Workflow

Use during first run or when resetting blank starter pages for a real wedding.

## Goal

Create a command center that helps a person planning a wedding answer:

- What is done?
- What is urgent?
- Who needs a reply?
- What did we decide?
- What source proves that?
- What should we work on next?

## Required Setup Questions

Ask before editing:

- Wedding or project name.
- Wedding date or target season.
- Venue or city, if known.
- Planning stage.
- Whether daily curation should run.
- Whether source connectors should be connected.
- Whether sensitive source files should use ignored `private/`.

Optional:

- Partner names.
- Wedding planner or coordinator.
- Main planning email.
- Drive folder name.
- Spotify playlist names.
- Media or image folder names.
- Guest-list source.
- Main vendor categories already in motion.

## Setup Actions

1. Update `wiki/index.md` with project name and known facts.
2. Populate only known starter facts. Leave unknowns blank.
3. Add setup tasks to `wiki/planning/todo.md`.
4. Add confirmed choices to `wiki/decisions/decisions.md`.
5. Add source-map placeholders to `wiki/documents/source-map.md`.
6. Create `private/` only when user chooses private mode.
7. Record setup choices in `wiki/log.md`.

## Success

User can ask:

```text
What should we work on next?
```

Agent can answer from local pages, pending sources, and connected tools when
available.
