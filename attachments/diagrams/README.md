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
- Seating chart and place-card PDFs built from guest exports and planning notes.
- Trivia slides built from user-approved questions and photos.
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
- Guest exports and meal or allergy notes become reviewed assignments and
  print-ready PDFs.
- User-approved trivia questions become an editable PowerPoint deck. The user
  imports it into Google Slides when a native Slides copy is needed.

## Files

- `capability-map.excalidraw` and `capability-map.svg`.
- `source-flow.excalidraw` and `source-flow.svg`.
- `agent-loop.excalidraw` and `agent-loop.svg`.
- `feature-workflows.excalidraw`, its README preview, `feature-workflows.svg`,
  and evidence summary `feature-workflows.md`.
- `build-feature-workflows.py` builds the feature workflow diagram.

Regenerate the seating and trivia workflow files with
`python3 tools/build-feature-workflows.py`.
