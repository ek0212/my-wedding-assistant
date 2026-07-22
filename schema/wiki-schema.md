# Wiki Schema

Wiki holds maintained wedding planning state. It should stay useful during active
planning and understandable later as an archive.

## Layers

- `raw/unprocessed/` - new notes, exports, emails, PDFs, screenshots, transcripts.
- `raw/processed/` - reviewed originals.
- `wiki/` - concise curated planning pages.
- `schema/` - operating model.
- `.agents/` - workflows and automations.
- `attachments/` - supporting files linked from sources or wiki pages.
- `private/` - optional ignored sensitive working files.

## Curated Page Frontmatter

Use this for durable wiki pages:

```yaml
---
aliases: []
tags: []
status: draft
sources: []
---
```

Status values:

- `draft` - useful but needs review.
- `stable` - reliable enough for planning.
- `stale` - likely outdated or superseded.

## Page Shape

Prefer:

```markdown
# Page Title

## Summary

## Current State

## Tasks

## Open Questions

## Related

## Sources
```

Use only sections that help.

## Source Discipline

- Do not rewrite raw source files.
- Do not copy whole emails or contracts into wiki pages.
- Summarize durable facts, commitments, deadlines, and open questions.
- Link processed source paths in frontmatter or `Sources`.
- Keep unknowns visible instead of guessing.

## Links

Use Obsidian wikilinks:

```markdown
See also: [[Page Name]]
```

Use aliases when needed:

```markdown
See also: [[Page Name|display text]]
```

## Index And Log

- Update `wiki/index.md` when important pages are created, renamed, merged, or
  retired.
- Update `wiki/log.md` after meaningful curation, setup, maintenance, or skipped
  connector work.
