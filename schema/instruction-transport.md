# Instruction Transport

My Wedding Assistant should work with Codex, Claude Code, and similar repo-aware
agents.

## Files

- `AGENTS.md` - primary contract.
- `CLAUDE.md` - Claude Code entrypoint that points back to `AGENTS.md`.
- `.agents/skills/` - portable workflows.
- `.agents/automations/` - scheduler-neutral prompts.
- `schema/` - human-readable operating model.

## Rules

- Keep `AGENTS.md` short enough to load every session.
- Put repeatable jobs in `.agents/skills/`.
- Put setup and schema facts in `schema/`.
- Avoid platform-specific commands unless a docs page clearly labels them.
- Prefer instructions that say what the agent should do, not which exact tool it
  must have.

## Connector Portability

Agents should first inspect available tools. If wedding-relevant connectors
exist, use them with narrow user-approved scope. Examples include Gmail, Google
Drive, Spotify, Docs, Sheets, and image folders. If tools are missing, ask user
to connect them through their platform or export files to `raw/unprocessed/`.
