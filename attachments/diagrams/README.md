# Diagrams

Excalidraw-style diagrams used by the root README.

## Purpose

Show how My Wedding Assistant works as a wedding command center:

- what capabilities it includes
- how source material becomes useful planning state
- how a repo-aware agent loops through setup, curation, drafting, and approval

## Components

- User.
- Repo-aware agent.
- Raw source inbox.
- Reviewed source archive.
- Wedding wiki.
- Task tracker.
- Decisions tracker.
- Optional Gmail and Google Drive connectors.
- Recording transcripts and meeting notes.
- Optional private mode.

## Boundaries

- Gmail and Google Drive are external tool connections.
- `private/` is optional ignored local storage for sensitive files.
- Sending messages, booking, paying, and finalizing decisions remain user
  approval points.

## Flows

- Source files, recording transcripts, and meeting notes enter
  `raw/unprocessed/`.
- Agent workflows extract durable facts.
- Current planning state lands in `wiki/`.
- Reviewed source files move to `raw/processed/`.
- Daily curation repeats the loop.

## Files

- `capability-map.excalidraw` and `capability-map.svg`.
- `source-flow.excalidraw` and `source-flow.svg`.
- `agent-loop.excalidraw` and `agent-loop.svg`.
