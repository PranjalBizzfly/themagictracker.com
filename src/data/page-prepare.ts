/* "What to prepare" rows ([item, why]) for hands-on guide pages. */
export const PAGE_PREPARE: Record<string, [string, string][]> = {
  "/guides/quickstart-set-up-in-an-afternoon": [
    ["A list of one team's equipment", "A small, real set is quicker to check than the whole estate."],
    ["Your main locations", "Each asset needs somewhere to be recorded."],
    ["Who will administer accounts", "Someone has to invite colleagues and set roles."],
    ["A printer and label stock", "Labels can then go on the same day."],
  ],
  "/guides/importing-your-first-spreadsheet": [
    ["A single header row", "Columns are mapped by their headings."],
    ["A unique tag per item", "It keeps one record for each physical thing."],
    ["Consistent category and location names", "Filters only group names that match exactly."],
    ["One date format", "Mixed formats are easy to misread."],
  ],
  "/guides/printing-and-applying-qr-labels": [
    ["The assets already in the register", "Labels are generated from their records."],
    ["Label stock suited to the surfaces", "Heat and handling wear out paper labels."],
    ["A test print", "Check it scans before printing a whole batch."],
  ],
  "/guides/running-your-first-field-audit": [
    ["The scope of the cycle", "A defined site or category gives the audit an end."],
    ["Labels on every item in scope", "Unlabelled items slow the walkround."],
    ["Named people for each area", "Gaps are noticed when someone owns them."],
    ["A way to handle exceptions", "Missing or unlisted items need a decision."],
  ],
  "/guides/setting-up-preventive-maintenance": [
    ["The equipment that matters most", "Start where a failure stops work."],
    ["Manufacturer service intervals", "A defensible starting point for schedules."],
    ["Technician or vendor names", "Every task needs someone responsible."],
  ],
  "/guides/configuring-user-roles-and-permissions": [
    ["A list of people and their jobs", "Roles should follow responsibilities."],
    ["Two administrators", "Access can still be managed if one is away."],
    ["A leaver process", "Accounts should be removed promptly."],
  ],
};
