# Seating and Trivia Workflow Diagram

## Purpose and Scope

This conceptual diagram shows two recently documented workflows in My Wedding
Assistant: reconciling guest data into print files, and building a trivia deck
that a user can convert to Google Slides. It describes intended agent workflows,
not deployed integrations.

## Discovery Method

Reviewed the repository's feature skills and their Quickstart prompts. No live
cloud inventory was needed because the diagram documents local, user-directed
workflows rather than deployed infrastructure.

## Evidence Matrix

| Component | Evidence |
|---|---|
| Guest export, attendance, meals, allergies, and table constraints | `.agents/skills/seating-chart-and-place-cards/SKILL.md:8-16` |
| Reconciliation, exception review, and user approval | `.agents/skills/seating-chart-and-place-cards/SKILL.md:20-30` |
| Seating chart and card PDF content and rendering checks | `.agents/skills/seating-chart-and-place-cards/SKILL.md:31-42` |
| Local private storage and no sharing without approval | `.agents/skills/seating-chart-and-place-cards/SKILL.md:20,51-54` |
| Trivia questions, topics, style, and photos | `.agents/skills/trivia-night-deck/SKILL.md:8-14` |
| Question and answer slides, editable PowerPoint, and replaceable images | `.agents/skills/trivia-night-deck/SKILL.md:18-29` |
| User-led Google Slides import | `.agents/skills/trivia-night-deck/SKILL.md:33-38` |
| Quickstart feature prompts | [Seating chart and place cards](../../QUICKSTART.md#seating-chart-and-place-cards), [Trivia night](../../QUICKSTART.md#trivia-night) |

## Data Contracts

| Flow | Input | Transformation | Output |
|---|---|---|---|
| Seating | Guest CSV or Excel export plus meal, allergy, RSVP, and table notes | Match guests and households, keep attendees, flag gaps, and present assignments for approval | Seating chart PDF with table, meal, and allergy details; place-card PDF with each name and table |
| Trivia | User-provided or approved questions and answers, event style, palette, and photos | Verify general-trivia facts, make question and reveal slides, and check slide rendering | Editable 16:9 `.pptx` with replaceable image objects; optional user-converted Google Slides copy |

The diagram treats export formats and output types as the contracts. It does not
represent example guest records, personal details, or actual account data.

## Components and Boundaries

- The dashed outer areas group the two workflows. They are not security
  boundaries.
- Guest exports can be kept under `private/` when private mode is enabled.
  Guest information must stay in the local vault unless the user approves
  sharing it.
- The user reviews table assignments before print files are built.
- Google Drive and Google Slides are user-controlled destinations. The repo
  documents a manual upload and conversion flow; it does not assert an active
  connector.
- Solid arrows show the ordered handoff between user and agent steps.

## Icons

No product icons are used. The diagram is conceptual and uses labels rather
than vendor marks.

## Assumptions and Omissions

- Table counts, guest counts, print dimensions, Avery product numbers, slide
  counts, and palettes are selected for each user's request.
- The workflow requires user review of unmatched records, missing meals, and
  table assignments before producing seating files.
- The diagram omits actual guest data, print-service integrations, and any
  connected Google account.
- It does not claim that a native Google Slides file is created automatically.

## Open Questions

None for the documented workflow. Each wedding still needs its own table plan,
print specification, trivia questions, and presentation style.

## Build and Validation

Run `python3 tools/build-feature-workflows.py` to generate the Excalidraw source
and README SVG preview. `sketch.py check` reported zero errors. The Excalidraw
renderer was unavailable because the `pomdtr.excalidraw-editor` extension is not
installed in this environment. The SVG preview was opened and visually checked
in the browser instead.
