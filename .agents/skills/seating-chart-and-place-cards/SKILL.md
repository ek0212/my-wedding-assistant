---
name: seating-chart-and-place-cards
description: Build a printable seating chart and table place cards from a guest export plus meal, allergy, and table notes. Use for Zola, The Knot, Joy, or spreadsheet guest lists, seating renders, escort cards, and Avery label or tent card printing.
---

Build print files. User reviews before printing.

## Inputs

- Guest export, such as a Zola, The Knot, or Joy CSV or Excel file.
- Meal choices and food preferences.
- Allergies and dietary restrictions, including any sent by text or email.
- Table count, seats per table, and table names or numbers.
- Seating notes, such as who sits together or apart.
- Print target: FedEx or another print shop, or a home printer.
- Card stock: Avery product number, tent card size, or flat card size.

## Workflow

1. Store guest data in `private/` when private mode is on.
2. Reconcile the export against RSVPs, meal choices, and allergy notes.
   - Match people by full name, then by household or party.
   - List unmatched names, missing meals, and duplicates. Ask before guessing.
   - Keep only guests marked as attending.
3. Draft table assignments when the user has not supplied them.
   - Keep households and couples together.
   - Follow sit-together and keep-apart notes.
   - Fill tables to the stated seat count.
4. Show the table assignments in a Markdown table. Get approval before building
   print files.
5. Build the seating chart PDF.
   - One labeled circle or rectangle per table.
   - Guest name, meal, and allergy for each seat.
   - Allergies in a clear contrasting color with a legend.
   - Poster size for a print shop, such as 24 x 36 in, or letter size for home.
6. Build place cards as a PDF matched to the chosen card stock.
   - Use the Avery template dimensions for the exact product number.
   - Include guest name and table. Add a meal icon or allergy note if requested.
   - For tent cards, print the name on both halves so it reads from either side.
7. Render each PDF to an image and check for clipped names, overlaps, wrong
   counts, and alignment against the card template.
8. Save outputs where the user asks. Add print steps to `wiki/planning/todo.md`.

## Printing Notes

- Ask the user to print one test sheet on plain paper and hold it against the
  card stock before printing the full set.
- Print shops usually need a PDF with the final trim size stated.
- Set home printers to actual size, not fit to page.

## Safety

Do not share guest names, allergies, or addresses outside the vault. Ask before
uploading guest data to any print service.

## Output

Return file paths, guest and table counts, allergy count, and any unresolved
names.
