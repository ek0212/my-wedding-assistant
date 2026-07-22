# 01 - Bootstrap

Simulated session. Fictional data.

## User Prompt

```text
Set up this My Wedding Assistant vault for my wedding.
Read AGENTS.md, then use .agents/skills/bootstrap-wedding-vault/SKILL.md.
Ask the required setup questions before editing.
```

## Agent Reads

- `AGENTS.md`
- `.agents/skills/bootstrap-wedding-vault/SKILL.md`
- `schema/setup-workflow.md`
- `schema/privacy-options.md`
- `schema/tool-connections.md`

## Agent Asks

```text
What wedding name, date or season, location, planning stage, privacy preference,
Gmail scope, Drive folder, and daily curation preference should I use?
```

## User Answers

```text
Mina and Theo. June 14, 2027. Portland, Maine. Venue selected and vendor outreach
started. Normal mode is fine. Gmail query can be Harbor Loft for now. Drive
folder is "Mina Theo Wedding". Yes to daily curation.
```

## Files Changed

- `wiki/index.md`
- `wiki/planning/todo.md`
- `wiki/documents/source-map.md`
- `wiki/log.md`

## Final Output

```text
Initialized command center for Mina and Theo.

Next actions:
- Add source material to raw/unprocessed/.
- Connect Gmail using the Harbor Loft query.
- Add the Drive folder name to the source map.
```

## Why This Matters

The agent does not start by inventing structure. It asks for setup choices, then
puts those choices in predictable files.
