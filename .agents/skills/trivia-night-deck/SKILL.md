---
name: trivia-night-deck
description: Build a trivia game slide deck for a welcome party, rehearsal dinner, or wedding-week game night. Use when the user wants Google Slides or PowerPoint trivia with question and answer reveal slides and image placeholders.
---

The user writes or approves the questions. The agent builds the deck.

## Inputs

- Questions and answers from the user, or topics to draft from.
- Round types, such as couple facts, picture puzzles, or general trivia.
- Event name, date, and color palette.
- Photos to use, or a request for image placeholders.
- Target app: Google Slides or PowerPoint.

## Workflow

1. Collect the questions. If the user only gives topics, draft questions and
   ask for approval before building.
2. Check facts in general trivia questions against a reliable source.
3. Plan one question slide and one reveal slide per question.
   - Question slide: question text and image slots.
   - Reveal slide: answer plus one short explanation.
4. Build the deck as an editable `.pptx`, 16:9.
   - Use real text boxes, not text baked into images.
   - Make each image slot a separate replaceable picture placeholder.
   - Use one heading font, one body font, and the user's palette.
5. Render each slide to an image and check for clipped text, overlaps, and
   empty placeholders that were meant to hold photos.
6. Save the deck where the user asks. Add any open question or photo tasks to
   `wiki/planning/todo.md`.

## Google Slides Import

1. Upload the `.pptx` to Google Drive.
2. Open it with Google Slides.
3. Choose File, then Save as Google Slides.
4. Click each placeholder image and choose Replace image.

## Lessons From Completed Artifacts

- When the user supplies a prior deck, inspect it for its visual system before
  building: background, heading and body fonts, palette, image treatments, and
  question/reveal rhythm. One wedding example used a pale ice-blue background
  (`#F5FAFE`), Georgia headings, Arial body text, navy text, blue accents, and
  split-image or triptych layouts. These are reference traits, not defaults.
- Keep text editable and each image placeholder independently replaceable.
  For a short sample, fit at least one complete question-and-reveal pair within
  the requested slide cap rather than sacrificing the answer reveal.
- A `.pptx` intended for Google Slides is not a native Slides file until the
  user imports and saves the converted copy. Describe the format accurately
  and verify the converted result before claiming it is ready in Slides.

## Output

Return the deck path, slide count, and any questions still missing answers or
photos.
