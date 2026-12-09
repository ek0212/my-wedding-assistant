# Tool Connections

Use this when user wants Gmail, Google Drive, Docs, Sheets, Spotify, image
folders, or other wedding-relevant source sync.

## Principle

The repo does not store credentials. The agent platform handles connection.

## Setup Flow

1. Ask user which agent platform they are using: Codex, Claude Code, or other.
2. Inspect available tools.
3. If Gmail tool exists, ask for wedding-specific scope:
   - planning email account
   - label
   - sender names
   - vendor names
   - search terms
   - date range
4. If Drive tool exists, ask for wedding-specific scope:
   - folder URL or name
   - key file names
   - Sheets, Docs, PDFs, or image folders
5. If Spotify or music tool exists, ask for wedding-specific scope:
   - playlist names
   - song preference sources
   - event or dance-floor segment
   - whether user wants playlist draft only or account changes
6. For other source tools, ask for the narrow wedding scope before reading.
7. If connector is missing, tell user to enable the relevant integration in
   their agent platform.
8. If platform cannot connect, ask user to export relevant files into
   `raw/unprocessed/`.

## Safety

- Never ask for passwords, OAuth tokens, API keys, cookies, or recovery codes.
- Never sync entire accounts by default.
- Hydrate only wedding-relevant search results, files, playlists, or media.
- Ask before creating or modifying external playlists.
- Store durable source map in `wiki/documents/source-map.md`.
- Keep unrelated account content out of repo.

## Useful Queries

Start narrow:

- vendor or venue names
- planning email address
- wedding date
- words like `contract`, `invoice`, `proposal`, `RSVP`, `room block`,
  `guest list`, `menu`, `timeline`
- song titles, artist names, `playlist`, `first dance`, `cocktail hour`,
  `reception`, `must play`, `do not play`

Broaden only when narrow queries miss expected files.
