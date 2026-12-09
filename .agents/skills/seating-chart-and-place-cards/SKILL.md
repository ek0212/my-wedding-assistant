---
name: seating-chart-and-place-cards
description: Build a printable seating chart and table place cards from a guest export plus meal, allergy, and table notes. Use for Zola, The Knot, Joy, or spreadsheet guest lists, seating renders, escort cards, and Avery label or tent card printing.
---

Build print files. User reviews before printing.

## Inputs

- Guest list, such as a Zola, The Knot, or Joy export, or the user's own
  spreadsheet.
- Meal choices and food preferences.
- Allergies and dietary restrictions, including any sent by text or email.
- Table count, seats per table, and table names or numbers.
- Seating notes, such as who sits together or apart.
- Print target: FedEx or another print shop, or a home printer.
- Card stock: Avery product number, tent card size, or flat card size.

## Intake Questions

Before drafting, check the wiki for answers. Ask only for what is missing, in
one grouped message. Do not guess room sizes or table capacities.

| Topic | Ask |
|---|---|
| Room | Room length and width, or the venue floor plan PDF. Indoor or outdoor, and the rain backup layout. |
| Fixed features | Where the dance floor, stage or DJ, bar, buffet, cake table, doors, restrooms, pillars, and windows or ocean view sit. |
| Tables | Table shape and size, such as 60 in round or 8 ft banquet. Seats per table, as confirmed by the venue. Head table or sweetheart table. Table names or numbers. |
| Guests | Which file is the final RSVP source. Plus-ones and children, with ages. Kids table, high chairs, or vendor meals. |
| Placement needs | Wheelchair access, guests who need to sit near exits or restrooms, older guests to seat away from speakers, and anyone to keep apart. |
| Meals | Meal options and their short labels or icons. Kids meal. Whether meals were preselected or are served buffet style. |
| Allergies | Each allergy and its severity. Whether the chart is for guests or only for catering staff. |
| Display | Who reads the chart. Sort by table or by last name. Poster size and orientation. Easel or frame size. |
| Cards | Card stock product number. Name format, such as full name or Mr. and Mrs. Table number on cards. Spare blank cards. |
| Style | Wedding colors as hex codes, fonts, motif, and language for headings. |
| Deadlines | Final RSVP date, the date the venue needs the floor plan, and the print shop's turnaround time. |

If the user only wants a quick sample, use placeholder values and label them as
placeholders on the output.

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
   - Use the poster or page size the user chose. Ask if it is missing.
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

## Lessons From Completed Artifacts

- Treat room renderings as planning illustrations, not venue-approved floor
  plans. Use measured dimensions and fixed features. Have the venue confirm
  table clearances, service aisles, partitions, and emergency egress.
- Separate guest counts from seated vendors or other non-guests. Reconcile
  attendance, occupied seats, open seats, table capacities, and meal totals
  against the approved source before export.
- Keep operational and guest-facing outputs separate. The catering copy may
  show confirmed meals, allergies, or dietary notes at each seat. Do not expose
  those details on public charts or place cards unless requested. A blank
  source field means unknown, not "none" or a default meal.
- Generate the chart and all place cards from the same approved seating data.
  Report their counts and flag companion files that still use an older source.
- For stock-specific cards, verify the exact template dimensions and page
  alignment. A PDF that looks centered can still drift on the physical sheet;
  test one plain-paper print at actual size before printing the full set.

## Safety

Do not share guest names, allergies, or addresses outside the vault. Ask before
uploading guest data to any print service.

## Output

Return file paths, guest and table counts, allergy count, and any unresolved
names.
