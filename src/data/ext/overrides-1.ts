import type { RichPageContent } from "@/data/page-content";

type Cap = { title: string; detail: string };
type Step = [string, string];

function build(o: {
  lead: string;
  problem: [string, string];
  solution: [string, string];
  caps: [string, string][];
  steps: [string, string][];
  faqs: [string, string][];
  example: [string, string[]];
  benefits: string[];
  prepare?: [string, string][];
}): Partial<RichPageContent> {
  const caps: Cap[] = o.caps.map(([title, detail]) => ({ title, detail }));
  const steps = o.steps.map(([title, detail]: Step, i) => ({ step: `0${i + 1}`, title, detail }));
  return {
    lead: o.lead,
    problemTitle: o.problem[0],
    problemBody: o.problem[1],
    solutionTitle: o.solution[0],
    solutionBody: o.solution[1],
    capabilities: caps,
    steps,
    faqs: o.faqs.map(([q, a]) => ({ q, a })),
    example: { title: o.example[0], steps: o.example[1] },
    benefits: o.benefits,
    ...(o.prepare ? { prepare: o.prepare } : {}),
  };
}

export const OVERRIDES_1: Record<string, Partial<RichPageContent>> = {
  "/about": build({
    lead: "The Magic Tracker gives organizations one place to identify, assign, service and audit physical equipment using QR labels and a shared register.",
    problem: ["Equipment Records Live In Too Many Places", "Asset lists sit in spreadsheets, service dates in inboxes and handover notes in chat. Nobody can say with confidence what exists, who holds it or what is due."],
    solution: ["One Register Built Around The Physical Item", "Each asset gets a record and a QR label. Allocations, maintenance, scans and changes attach to that record, so the history follows the item instead of the person who last updated a file."],
    caps: [
      ["QR-Linked Asset Records", "Link physical equipment to a digital record through a QR label."],
      ["Allocation And Handover Tracking", "Record who holds an asset, from when, with notes."],
      ["Maintenance And Consumables", "Track service schedules and supply quantities alongside assets."],
      ["Role-Based Access", "Admins, managers, staff, technicians and auditors see what their role allows."],
      ["Reports And Exports", "Export records to CSV or Excel and schedule PDF or Excel reports."],
    ],
    steps: [
      ["Set Up Your Organization", "Create the organization and configure locations, departments and roles."],
      ["Bring In Your Assets", "Import an existing CSV or Excel list or add records directly."],
      ["Label, Scan And Review", "Apply QR labels, scan in the field and review status and history."],
    ],
    faqs: [
      ["Who Is The Platform For?", "Teams that manage physical equipment such as IT, facilities and operations, and the managers and auditors who rely on their records."],
      ["Do We Need To Replace Our Spreadsheets First?", "No. You can import your existing file and continue from there."],
      ["Is It A Full CMMS?", "It is deliberately lighter than a CMMS, covering tracking, maintenance and reporting without heavy configuration."],
    ],
    example: ["An Illustrative Rollout At A Mid-Sized Office", ["The admin creates the organization and imports a laptop list.", "Labels are printed and applied room by room.", "Staff scan a label to see the record and assignment.", "Managers review status and upcoming service from the overview."]],
    benefits: ["One shared source of truth for equipment.", "History stays with each item.", "Setup does not require a long project."],
  }),

  "/about/better-than-spreadsheets-lighter-than-a-cmms": build({
    lead: "Spreadsheets are easy but fragile, and a full CMMS can be more system than a small team needs. The Magic Tracker sits between the two.",
    problem: ["Two Options That Both Fall Short", "A spreadsheet has no scan, no audit trail and no permissions. A heavy CMMS asks for consulting, configuration and training before it delivers value."],
    solution: ["Structure Without The Weight", "You keep the familiar import and export of CSV and Excel, and gain QR labels, role-based access, activity history, maintenance schedules and scheduled reports in a workspace that can be configured in an afternoon."],
    caps: [
      ["Import And Export Freedom", "Bring spreadsheets in with column mapping and export clean records anytime."],
      ["Scan Instead Of Search", "A QR label opens the matching record from a phone camera."],
      ["Enforced Data Quality", "Mandatory fields and custom columns keep records consistent."],
      ["History Spreadsheets Cannot Keep", "Edits, handovers and scans are logged with who and when."],
      ["Maintenance Without Complexity", "Schedule services and get due-soon alerts without a heavy work order system."],
    ],
    steps: [
      ["Compare Your Current Process", "List what your spreadsheet cannot do today, such as history, permissions or reminders."],
      ["Import Your Existing Data", "Upload the file and map its columns to asset fields."],
      ["Add Only What You Need", "Turn on labels, maintenance and reports as the team is ready."],
    ],
    faqs: [
      ["Can We Leave Later?", "Yes. Records can be exported to CSV or Excel at any time."],
      ["When Is A Full CMMS The Better Choice?", "If you need deep work order management far beyond tracking and scheduled maintenance, a dedicated CMMS may suit you better."],
      ["Does It Replace Every Spreadsheet?", "It replaces the asset register. Other analysis files can still use exported data."],
    ],
    example: ["An Illustrative Move From Spreadsheet To Register", ["A facilities lead exports the old sheet.", "Columns are mapped during import.", "Labels are applied to the equipment.", "The old file is archived once records are verified."]],
    benefits: ["Keeps the ease of a spreadsheet.", "Adds controls a spreadsheet lacks.", "Avoids CMMS overhead."],
  }),

  "/about/separate-organization-data": build({
    lead: "Each organization has its own isolated data, structured into companies, locations, departments and users.",
    problem: ["Shared Systems Risk Shared Data", "When several groups use one tool, a loose permission or filter can expose another group's records."],
    solution: ["Every Request Checked Against Your Organization", "Requests are validated on the server against your organization, so one company's data is not shown to another. Within your organization, you model companies, sites and roles to match reality."],
    caps: [
      ["Organization-Level Isolation", "Records belong to one organization and are not visible to others."],
      ["Multi-Company Structure", "Manage multiple legal entities inside one organization."],
      ["Sites, Floors And Rooms", "Model campuses, buildings, floors and rooms."],
      ["Departments", "Map departments to locations and people."],
      ["Roles And Permissions", "Control what each user can see and do."],
    ],
    steps: [
      ["Create The Organization", "Set up the top-level organization profile."],
      ["Add Companies And Locations", "Define entities, sites and departments."],
      ["Invite Users With Roles", "Give each person the access their job requires."],
    ],
    faqs: [
      ["Can Another Customer See Our Records?", "No. Requests are checked on the server against your organization."],
      ["Can One Organization Hold Several Companies?", "Yes, through multi-company group support."],
      ["Can Users Be Limited To Part Of The Organization?", "Access follows role and permission settings."],
    ],
    example: ["An Illustrative Group Structure", ["The group admin creates the organization.", "Two subsidiaries are added as companies.", "Each site gets floors and rooms.", "Managers are given roles for their own area."]],
    benefits: ["Clear data boundaries.", "Structure that mirrors the business.", "Access that follows responsibility."],
    prepare: [
      ["List Of Legal Entities", "So companies can be created correctly."],
      ["Site And Room Outline", "So locations match the physical layout."],
      ["Who Needs Which Access", "So roles can be assigned from the start."],
    ],
  }),

  "/analytics": build({
    lead: "The Analytics section covers live asset visibility, maintenance monitoring, audits and reporting built from the records you keep.",
    problem: ["Status Questions Without Reliable Answers", "How many assets are in use, which services are late, and what changed last week are hard to answer from scattered files."],
    solution: ["Reporting Drawn From Recorded Work", "Metrics reflect the allocations, scans, services and changes recorded in the workspace. Pages in this section explain each capability in detail."],
    caps: [
      ["Asset Lifecycle Reports", "Follow assets from acquisition through allocation to retirement."],
      ["Overdue Maintenance Alerts", "Get reminders before scheduled service dates slip."],
      ["Consumable Stock Monitoring", "Watch quantities of toner, paper and parts."],
      ["QR Scan Device And Time Logging", "Review timestamp, device and browser for each scan."],
      ["Unchangeable Activity Log", "Audit create, update and delete actions with actor and time."],
    ],
    steps: [
      ["Record Work As It Happens", "Scans, allocations and services update the data automatically."],
      ["Filter And Inspect", "Narrow views to overdue, low or flagged items."],
      ["Share Reports", "Schedule PDF and Excel reports to stakeholders."],
    ],
    faqs: [
      ["Where Do The Figures Come From?", "From the records in your organization."],
      ["Can Reports Be Emailed?", "Yes, PDF and Excel reports can be scheduled."],
      ["Who Can See Analytics?", "Access follows each person's role."],
    ],
    example: ["An Illustrative Weekly Review", ["Check services due this week.", "Review low consumables.", "Scan the activity log for unusual changes.", "Send the summary report to leadership."]],
    benefits: ["Problems surface earlier.", "Reports need no manual assembly.", "Evidence is available for audits."],
  }),

  "/analytics/asset-lifecycle-reports": build({
    lead: "See how assets move from acquisition through allocation, service and retirement, and report on that progression for management.",
    problem: ["Lifecycle Stories Are Scattered", "Purchase details are with finance, assignments with IT and repairs in email. Nobody sees an asset's full journey."],
    solution: ["One Timeline Per Asset, Summarized Across The Portfolio", "Status changes and events are recorded against each asset, so lifecycle reporting reflects what actually happened."],
    caps: [
      ["Status Progression", "Track Available, Allocated, Under Maintenance, Retired and Disposed states."],
      ["Acquisition To Retirement", "View an asset's progression end to end."],
      ["Portfolio Value View", "Compare acquisition value with current book value."],
      ["Filtered Views", "Narrow reports by category, location or status."],
      ["Export And Scheduling", "Send PDF or Excel versions to stakeholders."],
    ],
    steps: [
      ["Keep Statuses Current", "Update records as assets change hands or state."],
      ["Filter To The Question", "Choose the category, site or period to examine."],
      ["Export Or Schedule", "Share the report with management."],
    ],
    faqs: [
      ["Which Stages Are Covered?", "Available, Allocated, Under Maintenance, Retired and Disposed."],
      ["Can Reports Be Scheduled?", "Yes, daily, weekly or monthly PDF and Excel reports."],
      ["Are Reports Accurate If Updates Are Missed?", "They reflect only what is recorded, so keep statuses current."],
    ],
    example: ["An Illustrative Laptop Fleet Review", ["Filter to laptops purchased several years ago.", "Check how many are still allocated.", "Identify those under repeated maintenance.", "Plan replacements from the results."]],
    benefits: ["Replacement planning with evidence.", "Fewer surprises at audit.", "Shared view for IT and finance."],
  }),

  "/analytics/consumable-stock-monitoring": build({
    lead: "Track real-time quantities of toner, paper, spare parts and other supplies so shortages are seen early.",
    problem: ["Supplies Vanish A Little At A Time", "Because each use is small, nobody counts until a printer stops or a repair waits for a part."],
    solution: ["Quantities With Minimum Thresholds", "Record stock and cost per unit, set a minimum and watch levels change as usage is logged."],
    caps: [
      ["Live Quantities", "See what is on hand now."],
      ["Minimum Thresholds", "Set levels that trigger low-stock attention."],
      ["Unit Cost Records", "Keep cost for each replenishment."],
      ["Department And Location Usage", "See where supplies are consumed."],
      ["Custom Columns", "Show the fields your team cares about in tables."],
    ],
    steps: [
      ["Add Consumables", "Create each item with its quantity and unit cost."],
      ["Set Minimums", "Choose a level that covers lead time."],
      ["Log Usage And Restocks", "Update quantities as supplies move."],
    ],
    faqs: [
      ["How Is This Different From Assets?", "Assets are individual tracked items. Consumables are quantities used up."],
      ["What Minimum Should We Set?", "Roughly the usage during reorder lead time plus a margin."],
      ["Can We See Usage By Department?", "Yes, usage can be viewed by department and location."],
    ],
    example: ["An Illustrative Toner Check", ["Open the consumables view.", "Spot cartridges below minimum.", "Reorder and note the new unit cost.", "Log the delivery to restore the quantity."]],
    benefits: ["Fewer stoppages.", "Reordering is prompted.", "Costs are visible."],
  }),

  "/analytics/overdue-maintenance-alerts": build({
    lead: "Receive reminders before scheduled service dates slip, and see what is already overdue.",
    problem: ["Preventive Maintenance Slides Quietly", "Service dates held in calendars or memory pass unnoticed, and equipment fails when it was due for attention."],
    solution: ["Due-Soon And Overdue Visibility", "Schedules are attached to assets, so upcoming and late services are flagged on cards and in filtered views."],
    caps: [
      ["Due-Soon Alerts", "Be warned ahead of the scheduled date."],
      ["Overdue Flags", "Identify services past due at a glance."],
      ["Per-Asset Schedules", "Attach maintenance plans to individual assets."],
      ["Advanced Filtering", "Isolate overdue items by site or category."],
      ["Report Delivery", "Include maintenance status in scheduled reports."],
    ],
    steps: [
      ["Define Schedules", "Set service intervals for the assets that need them."],
      ["Watch The Alerts", "Review due-soon and overdue items."],
      ["Record The Service", "Log completed work so the next date is set."],
    ],
    faqs: [
      ["Who Gets The Alerts?", "Notifications follow your configured roles and report recipients."],
      ["Do Alerts Replace Logging The Work?", "No, completed work still needs to be recorded."],
      ["Can We Filter To Overdue Only?", "Yes, advanced filters isolate overdue items."],
    ],
    example: ["An Illustrative HVAC Round", ["A unit shows as due soon.", "The facilities lead schedules a technician.", "The service is logged on completion.", "The next due date is set."]],
    benefits: ["Fewer unplanned failures.", "Clear ownership of late work.", "Evidence of upkeep."],
  }),

  "/analytics/qr-scan-device-and-time-logging": build({
    lead: "Each QR scan records a timestamp, device, browser and optional location, giving a trail of who looked at what and when.",
    problem: ["Physical Checks Leave No Trace", "Without a record, nobody can show an audit was walked or that an asset was inspected on a given day."],
    solution: ["A Log Entry For Every Scan", "Scanning a label creates an entry against the asset with the details the platform captures, helping security and audit reviews."],
    caps: [
      ["Timestamped Scans", "Know exactly when a label was scanned."],
      ["Device And Browser Details", "See what was used to scan."],
      ["Optional Location", "Location is captured only when allowed."],
      ["Per-Asset History", "Scans appear in the asset's timeline."],
      ["Audit Support", "Use scan records as evidence of physical verification."],
    ],
    steps: [
      ["Label Assets", "Apply QR labels linked to records."],
      ["Scan In The Field", "Use a phone browser or the Android app."],
      ["Review The Log", "Inspect scan entries for an asset or period."],
    ],
    faqs: [
      ["Is Location Always Collected?", "No, location is optional."],
      ["Does Scanning Need An App?", "Browser scanning works without installing an app."],
      ["Where Is The Privacy Detail?", "See the privacy policy for how scan data is handled."],
    ],
    example: ["An Illustrative Quarterly Check", ["An auditor scans each labelled item in a room.", "Each scan is timestamped.", "Missing scans reveal unchecked items.", "The log is reviewed before sign-off."]],
    benefits: ["Verifiable physical checks.", "Clear accountability.", "Less manual note-taking."],
  }),

  "/analytics/unchangeable-activity-log": build({
    lead: "Every create, update and delete action is logged with the actor and timestamp so changes can be reviewed later.",
    problem: ["Nobody Knows Who Changed A Record", "When a value is wrong or an asset disappears, there is no way to tell who edited it or when."],
    solution: ["A Permanent Trail Of Actions", "The activity log captures each action with who and when, giving compliance teams and admins evidence without relying on memory."],
    caps: [
      ["Create, Update, Delete Events", "All three action types are recorded."],
      ["Actor And Time", "Each entry shows who acted and when."],
      ["Per-Asset Timeline", "Inspect the chronology for one asset."],
      ["Filtering", "Narrow the stream to what you need."],
      ["Audit Support", "Use entries as evidence during reviews."],
    ],
    steps: [
      ["Work As Normal", "Actions are logged automatically."],
      ["Open The Log", "Find the record or time period in question."],
      ["Review And Follow Up", "Act on unexpected changes."],
    ],
    faqs: [
      ["Can Users Edit Log Entries?", "The log is designed as a record of what happened and is not edited by users."],
      ["Does It Include Deletions?", "Yes, delete actions are logged."],
      ["Who Can View It?", "Access follows role permissions."],
    ],
    example: ["An Illustrative Value Dispute", ["A cost looks wrong on a record.", "The admin opens the activity stream.", "The edit and its author are found.", "The value is corrected and noted."]],
    benefits: ["Accountability for changes.", "Faster investigations.", "Audit evidence."],
  }),

  "/features": build({
    lead: "The Features directory lists the capabilities of The Magic Tracker, grouped by what teams do with their equipment.",
    problem: ["Hard To Know What A Tool Really Does", "Long feature lists blur together, and evaluators cannot tell which capabilities matter for their process."],
    solution: ["A Directory Of Verified Capabilities", "Each page explains one capability, who it helps and how it fits the register, from tagging and import to approvals and roles."],
    caps: [
      ["Tagging And QR", "Asset tags, serials, QR labels and batch printing."],
      ["Scanning", "Browser camera scanning and the Android field app."],
      ["Import And Export", "CSV and Excel import, column mapping and export."],
      ["Search And Editing", "Smart search and bulk asset editing."],
      ["Approvals And Roles", "Multi-step approvals and a custom role builder."],
      ["Finance And Archival", "Book value and written-off asset archival."],
    ],
    steps: [
      ["Browse By Need", "Pick the group closest to your problem."],
      ["Read The Detail", "Open a feature page for specifics."],
      ["Match To Your Process", "Shortlist what you will enable."],
    ],
    faqs: [
      ["Are Features Plan-Dependent?", "Some limits vary by plan, so check the pricing page."],
      ["Can I Request A Demo?", "Use the contact page to ask."],
      ["Is Everything Listed Available?", "Pages describe capabilities the site states."],
    ],
    example: ["An Illustrative Evaluation", ["List your top five needs.", "Open the matching feature pages.", "Note any plan limits.", "Share the shortlist with colleagues."]],
    benefits: ["Faster evaluation.", "Clear scope per feature.", "Less guesswork."],
  }),

  "/features/smart-asset-search": build({
    lead: "Search across tags, names, serial numbers, brands and locations, with recent searches close at hand.",
    problem: ["Finding One Asset Wastes Time", "Scrolling long lists or remembering exact tag formats slows every lookup."],
    solution: ["One Box For Many Fields", "Type part of a tag, name, serial, brand or location and get matching records, with recent history for repeat lookups."],
    caps: [
      ["Multi-Field Search", "Match tags, names, serials, brands and locations."],
      ["Recent Search History", "Return to earlier lookups quickly."],
      ["Partial Matches", "Find items without the full value."],
      ["Quick Open", "Jump from result to record."],
      ["Available To All Users", "Everyone can search within their permissions."],
    ],
    steps: [
      ["Open Search", "Use the search bar or modal."],
      ["Type What You Know", "A fragment of any supported field."],
      ["Open The Record", "Select the correct result."],
    ],
    faqs: [
      ["Which Fields Are Searched?", "Tags, names, serial numbers, brands and locations."],
      ["Can I See Others' Assets?", "Results respect your role."],
      ["Is Scanning Faster?", "If the asset is in front of you, scanning its QR label is."],
    ],
    example: ["An Illustrative Helpdesk Lookup", ["A caller gives part of a serial number.", "The agent types it.", "The matching laptop appears.", "The agent checks who holds it."]],
    benefits: ["Faster lookups.", "No need for exact tags.", "Less training."],
  }),

  "/features/written-off-asset-archival": build({
    lead: "Retain historical depreciated values for written-off equipment so finance and audit can still refer to them.",
    problem: ["Write-Offs Erase The Evidence", "When retired items are deleted or buried, finance cannot reconstruct what was held or what it was worth."],
    solution: ["Archived Records With Their Values", "Written-off assets stay in the system with their history and depreciated values, separate from active inventory."],
    caps: [
      ["Archived Record Retention", "Keep records of written-off items."],
      ["Historical Depreciated Values", "Preserve the values at write-off."],
      ["Full History Intact", "Allocations and changes remain visible."],
      ["Separate From Active Inventory", "Archived items do not clutter working views."],
      ["Reinstatement Possible", "Return an item to active inventory if it is found."],
    ],
    steps: [
      ["Write Off The Asset", "Record the write-off on the asset."],
      ["Value Is Retained", "The depreciated value is kept."],
      ["Review Later", "Open the archive for audits."],
    ],
    faqs: [
      ["Are Written-Off Assets Deleted?", "No, they are archived."],
      ["Can They Be Restored?", "Yes, through reinstatement."],
      ["Who Benefits?", "Finance and audit teams."],
    ],
    example: ["An Illustrative Year-End Audit", ["An auditor asks about retired monitors.", "Finance opens the archive.", "Values at write-off are shown.", "History confirms the dates."]],
    benefits: ["Audit-ready records.", "Cleaner active views.", "No lost history."],
  }),

  "/guides": build({
    lead: "Guides walks you through setting up and running The Magic Tracker, step by step.",
    problem: ["Good Software Still Needs A Starting Point", "New admins do not know what to configure first, and teams skip steps that matter later."],
    solution: ["Task-Based Walkthroughs", "Each guide covers one job, such as creating your organization, scheduling reports, configuring email, API keys, HR connections or checklists."],
    caps: [
      ["Creating Your Organization", "Sign up, choose a plan and configure the profile."],
      ["Scheduling PDF And Excel Reports", "Set recurring report delivery."],
      ["Configuring Email And SMTP", "Prepare outgoing email."],
      ["Generating And Using API Keys", "Create keys for integrations."],
      ["Connecting Your HR System", "Link people records."],
      ["Managing Employee Exit Clearances", "Handle returns when people leave."],
    ],
    steps: [
      ["Pick Your Task", "Choose the guide that matches your goal."],
      ["Follow The Steps", "Work through it in order."],
      ["Verify The Result", "Check the outcome in your workspace."],
    ],
    faqs: [
      ["Where Should A New Admin Start?", "With Creating Your Organization."],
      ["Do Guides Assume Technical Skill?", "Most do not."],
      ["Can I Ask For Help?", "Use the contact page."],
    ],
    example: ["An Illustrative First Week", ["Create the organization.", "Import the asset list.", "Configure email.", "Schedule a weekly report."]],
    benefits: ["Faster setup.", "Fewer missed steps.", "Confidence for new admins."],
    prepare: [
      ["Admin Contact Details", "Needed to create the account."],
      ["Existing Asset File", "So you can import early."],
      ["Report Recipients", "So scheduling is quick."],
    ],
  }),

  "/guides/creating-your-organization": build({
    lead: "Sign up, choose a plan and configure your organization profile so the workspace is ready for assets and people.",
    problem: ["A Weak Start Causes Rework", "Rushing the first setup leads to wrong locations, missing roles and cleanup later."],
    solution: ["A Short, Ordered Setup", "Create the organization, select a plan and complete the profile before importing records or inviting colleagues."],
    caps: [
      ["Account Sign-Up", "Create the first admin account."],
      ["Plan Selection", "Choose the plan that fits your size."],
      ["Organization Profile", "Enter the details that identify your organization."],
      ["Next Steps Ready", "Move on to locations, roles and imports."],
    ],
    steps: [
      ["Sign Up", "Create your account and verify your email."],
      ["Choose A Plan", "Pick the plan that suits your needs."],
      ["Configure The Profile", "Complete the organization details."],
    ],
    faqs: [
      ["Do I Need A Card To Start?", "Check the pricing page for plan terms."],
      ["Can I Change Plans?", "See the pricing page for plan options."],
      ["What Should I Do After?", "Add locations and import your assets."],
    ],
    example: ["An Illustrative Setup Session", ["The admin signs up.", "Selects a plan.", "Completes the profile.", "Starts the asset import."]],
    benefits: ["A clean foundation.", "Less rework.", "Quick time to first record."],
    prepare: [
      ["Organization Name And Details", "Used in the profile."],
      ["Plan Choice", "Determines limits."],
      ["Admin Email", "Used for sign-in and verification."],
      ["Asset List", "Ready for import after setup."],
    ],
  }),
};
