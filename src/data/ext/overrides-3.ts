import type { RichPageContent } from "@/data/page-content";

type Cap = [string, string];

function mk(o: {
  lead: string;
  problem: [string, string];
  solution: [string, string];
  caps: Cap[];
  steps: Cap[];
  faqs: Cap[];
  example: [string, string[]];
  benefits: string[];
  prepare?: [string, string][];
}): Partial<RichPageContent> {
  return {
    lead: o.lead,
    problemTitle: o.problem[0],
    problemBody: o.problem[1],
    solutionTitle: o.solution[0],
    solutionBody: o.solution[1],
    capabilities: o.caps.map(([title, detail]) => ({ title, detail })),
    steps: o.steps.map(([title, detail], i) => ({ step: `0${i + 1}`, title, detail })),
    faqs: o.faqs.map(([q, a]) => ({ q, a })),
    example: { title: o.example[0], steps: o.example[1] },
    benefits: o.benefits,
    ...(o.prepare ? { prepare: o.prepare } : {}),
  };
}

export const OVERRIDES_3: Record<string, Partial<RichPageContent>> = {
  "/platform/procurement-requests": mk({
    lead: "Route purchase requests through approval rules so buying equipment is recorded, reviewed and tied to the assets it creates.",
    problem: ["Purchases Start In Chat And End Nowhere", "Requests for a new laptop or replacement part arrive by email or message. Approvers lack context, and once the item is bought nobody links it back to the register."],
    solution: ["Requests With Approval Rules", "Submit a request, send it through company and amount rules, and keep the decision on record so the purchase can later become an asset."],
    caps: [
      ["Structured Requests", "Requesters describe what they need and why, in one place instead of scattered messages."],
      ["Approval By Company And Amount", "Rules decide who must approve, based on the company and the value involved."],
      ["Decision Record", "Approvals and rejections are kept with the request for later review."],
      ["Link To Vendors", "Relate a request to the vendor record so supplier details stay together."],
      ["Role-Based Access", "Only people with the right role can approve or see requests."],
    ],
    steps: [
      ["Submit The Request", "Describe the item, quantity and reason."],
      ["Approve Or Reject", "The approver named by the rules reviews it."],
      ["Record The Asset", "Once bought, add the item to the register."],
    ],
    faqs: [
      ["Is Procurement Available On Every Plan?", "Procurement is part of the paid plans; see the plan comparison for details."],
      ["Who Approves A Request?", "The approver is set by your company and amount rules."],
      ["Can A Request Become An Asset?", "Yes, once the item arrives you can add it to the register so it is tracked from day one."],
    ],
    example: ["A Replacement Monitor Request (Illustrative)", ["A designer requests a new monitor for the studio.", "The amount falls under the team lead's rule, so the lead approves.", "The purchase is made and the delivery noted.", "The monitor is added to the register and assigned to the designer."]],
    benefits: ["Spending decisions leave a trail.", "Approvers see context before they decide.", "Purchased items enter the register instead of being forgotten."],
  }),
  "/pricing/plan-feature-comparison": mk({
    lead: "See what the Beginner, Pro and Premium plans include side by side so you can pick the one that fits your team.",
    problem: ["Plans Are Hard To Judge From Headlines", "A plan can look right until you discover that audits, depreciation or procurement are missing. Finding out after signing up wastes time."],
    solution: ["One Matrix, Three Plans", "The comparison lays out capabilities and limits for each plan in one table so evaluators can check their must-haves first."],
    caps: [
      ["Beginner Plan", "Free, with core asset tracking, QR labels and CSV or Excel import."],
      ["Pro And Premium", "Paid plans that add features such as audits, depreciation, scheduled reports and procurement."],
      ["Monthly Or Yearly Billing", "Paid plans can be billed monthly or yearly."],
      ["Change Plans Anytime", "Upgrade or downgrade as your needs change."],
    ],
    steps: [
      ["List Your Must-Haves", "Write down the features your team depends on."],
      ["Check The Matrix", "Find each one against the three plans."],
      ["Start And Adjust", "Begin on the plan that fits and change it later."],
    ],
    faqs: [
      ["Is The Beginner Plan Really Free?", "Yes, and no credit card is required."],
      ["Can I Switch Later?", "Yes, plans can be upgraded or downgraded at any time."],
      ["Where Do I Sign Up?", "From the signup page, where you choose your plan."],
    ],
    example: ["Choosing For A Small Team (Illustrative)", ["A team lists QR labels, audits and scheduled reports.", "QR labels are covered on Beginner, the other two are not.", "They compare Pro and Premium for the remaining items.", "They sign up and adjust the plan if needs grow."]],
    benefits: ["No surprises after signup.", "Must-haves are checked before money is spent.", "Plans can change as the team grows."],
  }),
  "/resources": mk({
    lead: "Practical guides and best practices for running physical asset management well.",
    problem: ["Good Practice Is Hard To Find", "Teams adopting asset tracking often learn by trial and error, repeating mistakes in labeling, audits and records."],
    solution: ["Playbooks Written For Operators", "This section gathers focused guides, each covering one topic you can apply in the field."],
    caps: [
      ["Why Spreadsheets Fail", "How static sheets lose history, ownership and maintenance timing."],
      ["Choosing Right-Sized Software", "Why mid-market teams need something lighter than a legacy suite."],
      ["QR Labeling Best Practices", "Placement, durability and consistency for labels."],
      ["Building An Audit-Ready Register", "Data hygiene that keeps records accurate all year."],
      ["Practical Guide To Physical Audits", "Plan cycles, assign scanners and resolve discrepancies."],
    ],
    steps: [
      ["Pick Your Problem", "Start from the topic closest to your current pain."],
      ["Read The Guide", "Follow its checklist and examples."],
      ["Apply It", "Put the practices into your own register."],
    ],
    faqs: [
      ["Who Are These Guides For?", "Operations and IT leaders, finance and audit staff and anyone managing physical assets."],
      ["Do I Need The Software To Use Them?", "No, the practices apply broadly, though examples reference The Magic Tracker."],
      ["Where Do I Start?", "With the guide that matches your biggest current problem."],
    ],
    example: ["A Reading Path (Illustrative)", ["An IT lead finds spreadsheets failing.", "Reads why spreadsheets fail.", "Moves on to QR labeling practices.", "Finishes with the audit guide."]],
    benefits: ["Shorter learning curve.", "Fewer repeated mistakes.", "Shared vocabulary across teams."],
  }),
  "/resources/building-an-audit-ready-asset-register": mk({
    lead: "Data hygiene practices that keep your asset register accurate every day, not just before an audit.",
    problem: ["Registers Decay Between Audits", "Records drift as items move, are replaced or are retired without an update. Preparing for an audit then becomes a scramble."],
    solution: ["Habits That Keep Records Current", "Consistent fields, clear ownership and prompt updates mean the register is already close to the truth when auditors ask."],
    caps: [
      ["Consistent Naming And Tags", "Use one convention so every asset is identifiable."],
      ["Named Owners", "Each asset has a holder who is accountable for it."],
      ["Complete Core Fields", "Serial, location, cost and purchase details are filled in at entry."],
      ["Supporting Documents", "Attach invoices and warranties to the record."],
      ["Change History", "Allocations and updates are kept as a trail."],
    ],
    steps: [
      ["Define Your Standards", "Agree on naming and required fields."],
      ["Fix At Entry", "Capture data correctly when assets arrive."],
      ["Review Regularly", "Spot-check records and clean gaps."],
    ],
    faqs: [
      ["Which Fields Matter Most?", "Identifier, owner, location and purchase details are a sound baseline."],
      ["How Often Should I Review?", "Regularly, on a schedule your team can keep."],
      ["Can I Import Existing Data?", "Yes, CSV and Excel import are available."],
    ],
    example: ["A Pre-Audit Cleanup (Illustrative)", ["A finance analyst filters for assets with no owner.", "Assigns holders after checking with managers.", "Attaches missing invoices.", "The register is ready for the auditor."]],
    benefits: ["Audits are calmer.", "Records can be trusted year-round.", "Missing data is found early."],
    prepare: [["Naming Convention", "Consistent tags prevent duplicates."], ["Required Fields List", "Everyone knows what must be filled."], ["Owner For Each Asset", "Accountability is clear."]],
  }),
  "/resources/choosing-right-sized-asset-software": mk({
    lead: "Why mid-market teams often need something faster to adopt than a legacy maintenance suite.",
    problem: ["Heavy Suites Slow Small Teams", "Large systems demand long setup, training and consultants, and teams end up using a fraction of the features."],
    solution: ["Match Tooling To Your Real Needs", "Choose software that covers tracking, allocation, maintenance and audits without a lengthy rollout."],
    caps: [
      ["Time To Value", "Can your team be productive within days?"],
      ["Feature Fit", "Does it cover allocation, repair, audit and reporting you actually use?"],
      ["Ease Of Use", "Can field staff scan and update without training?"],
      ["Plan Flexibility", "Can you start free and move up as needs grow?"],
      ["Data Portability", "Can you import and export in CSV or Excel?"],
    ],
    steps: [
      ["List Real Workflows", "Write down what you do today."],
      ["Score Candidates", "Rate each tool against those workflows."],
      ["Pilot Small", "Try with one location before committing."],
    ],
    faqs: [
      ["Is Bigger Software Better?", "Not necessarily; extra features add cost and complexity if unused."],
      ["Can I Start Small?", "Yes, there is a free Beginner plan."],
      ["Can I Leave Later?", "Records can be exported in CSV or Excel."],
    ],
    example: ["An Evaluation (Illustrative)", ["A facilities manager lists five workflows.", "Scores two tools against them.", "Pilots the better fit in one building.", "Expands after a month."]],
    benefits: ["Faster rollout.", "Costs match usage.", "Less training burden."],
  }),
  "/resources/practical-guide-to-physical-asset-audits": mk({
    lead: "Plan audit cycles, assign people to scan, and resolve discrepancies without losing weeks.",
    problem: ["Audits Become Long Counting Exercises", "Without a plan, people count the same areas twice, miss others and argue over mismatches afterward."],
    solution: ["A Repeatable Audit Cycle", "Scope the audit, assign scanners to locations, record what is found and resolve differences against the register."],
    caps: [
      ["Audit Scope", "Choose the locations or categories to cover."],
      ["Assigned Scanners", "Give each person a clear area."],
      ["QR Scanning", "Scan labels to confirm presence and location."],
      ["Discrepancy Review", "Compare findings with the register and decide the outcome."],
      ["Closing The Audit", "Record results and update records."],
    ],
    steps: [
      ["Plan The Cycle", "Set scope, dates and people."],
      ["Scan On Site", "Confirm each asset in place."],
      ["Resolve Gaps", "Investigate missing or misplaced items."],
    ],
    faqs: [
      ["How Often Should We Audit?", "Set a cycle your team can sustain, such as per location on a rotation."],
      ["What Counts As A Discrepancy?", "An asset missing, in the wrong place or not in the register."],
      ["Are Audits On Every Plan?", "Audits are on the paid plans."],
    ],
    example: ["A Floor Audit (Illustrative)", ["Two staff are assigned floors one and two.", "They scan labels as they walk.", "Three items are not found.", "The manager checks transfers and updates the records."]],
    benefits: ["Less duplicated effort.", "Faster resolution.", "A clear record of each audit."],
    prepare: [["Location List", "Defines scope."], ["Scanner Assignments", "Avoids overlap."], ["Current Register Export", "Baseline for comparison."]],
  }),
  "/resources/qr-labeling-best-practices": mk({
    lead: "How to label assets so every tag stays readable, attached and linked to the right record.",
    problem: ["Bad Labels Break Tracking", "Peeling, unreadable or duplicated labels send scanners to the wrong record or nowhere at all."],
    solution: ["Labeling Habits That Last", "Choose durable labels, place them consistently and link each to a single asset record."],
    caps: [
      ["Durable Materials", "Pick labels suited to the surface and environment."],
      ["Consistent Placement", "Put labels in the same spot on similar assets."],
      ["One Label, One Asset", "Avoid duplicates to keep records unambiguous."],
      ["Scan Testing", "Scan after applying to confirm it opens the record."],
      ["Replacement Process", "Reprint damaged labels without losing history."],
    ],
    steps: [
      ["Choose Labels", "Select material and size."],
      ["Apply And Scan", "Attach and test each label."],
      ["Maintain", "Replace worn labels during audits."],
    ],
    faqs: [
      ["Where Should Labels Go?", "Somewhere visible and flat that is not subject to heavy wear."],
      ["What If A Label Is Damaged?", "Reprint it and attach it to the same record."],
      ["Do Scans Need Internet?", "Scanning opens the record in the web app, so a connection is typically needed."],
    ],
    example: ["Labeling A Laptop Batch (Illustrative)", ["Staff print labels for twenty laptops.", "Each is attached under the lid corner.", "A scan confirms each opens the right record.", "Any failed label is reprinted."]],
    benefits: ["Reliable scans.", "Fewer replacements.", "Clean records."],
    prepare: [["Label Stock", "Must suit the surface."], ["Placement Rule", "Keeps labels consistent."], ["Test Scanner Device", "Verifies each label."]],
  }),
  "/resources/why-spreadsheets-fail-at-asset-tracking": mk({
    lead: "Why static spreadsheets lose history, ownership and maintenance timing as asset counts grow.",
    problem: ["A Sheet Is A Snapshot", "Spreadsheets show how things looked when last edited. They rarely show who held an item, when it was moved or when service is due."],
    solution: ["A Register That Records Events", "Moving to a tracking system keeps allocation, maintenance and audit history attached to each asset."],
    caps: [
      ["Lost History", "Overwritten cells erase what happened before."],
      ["Unclear Ownership", "Nobody is accountable for a row."],
      ["Missed Maintenance", "Dates sit in cells with no reminders."],
      ["Version Confusion", "Copies drift apart across inboxes."],
      ["Easy Migration", "CSV and Excel import bring existing rows across."],
    ],
    steps: [
      ["Export The Sheet", "Clean the columns."],
      ["Import The Records", "Bring them into the register."],
      ["Retire The Sheet", "Use the register as the single source."],
    ],
    faqs: [
      ["Are Spreadsheets Ever Fine?", "For a handful of assets, yes."],
      ["Can I Keep My Data?", "Yes, import your rows from CSV or Excel."],
      ["What Do I Gain?", "History, ownership and scheduled reminders."],
    ],
    example: ["Replacing A Shared Sheet (Illustrative)", ["An office manager exports the equipment sheet.", "Imports it into the register.", "Labels the assets.", "Archives the old file."]],
    benefits: ["No lost history.", "Clear accountability.", "Single source of truth."],
  }),
  "/roles": mk({
    lead: "How roles control what each person in your organization can see and do, and how administrators manage them.",
    problem: ["Everyone With Full Access Is A Risk", "When all users can edit or approve anything, mistakes and misuse become harder to prevent or trace."],
    solution: ["Access That Follows Responsibility", "Administrators assign roles so people see and change only what their job requires."],
    caps: [
      ["Role Assignment", "Administrators decide each user's role."],
      ["Workspace Administration", "Organization settings are managed by admins."],
      ["Approval Rights", "Approvals follow assigned permissions."],
      ["Organization Isolation", "Every request is checked against your organization."],
      ["Role Reviews", "Update roles as people change jobs."],
    ],
    steps: [
      ["Invite Users", "Add people to the workspace."],
      ["Assign Roles", "Match access to responsibilities."],
      ["Review Periodically", "Adjust as teams change."],
    ],
    faqs: [
      ["Who Can Change Roles?", "Workspace administrators."],
      ["Can Users See Other Organizations?", "No, each request is checked against your organization."],
      ["How Often Should Roles Be Reviewed?", "Whenever someone changes role or leaves."],
    ],
    example: ["A New Team Member (Illustrative)", ["An admin invites a technician.", "Assigns a role suited to field work.", "The technician scans and updates assets.", "Access is adjusted after a promotion."]],
    benefits: ["Least-privilege access.", "Clear accountability.", "Simple administration."],
  }),
  "/solutions": mk({
    lead: "See how IT, facilities, manufacturing, healthcare, education and finance teams use The Magic Tracker.",
    problem: ["Every Industry Tracks Differently", "A hospital, a school and a factory hold different assets with different rules, and generic advice rarely fits."],
    solution: ["Use Cases By Team And Sector", "Browse scenarios built around real workflows so you can find the one closest to yours."],
    caps: [
      ["IT Teams", "Laptops, onboarding and offboarding gear."],
      ["Facilities", "Equipment, maintenance and repairs."],
      ["Manufacturing", "Tools and machinery with service schedules."],
      ["Healthcare", "Equipment tracked across departments."],
      ["Education", "Devices and lab equipment across campuses."],
      ["Finance", "Depreciation and audit-ready records."],
    ],
    steps: [
      ["Find Your Sector", "Choose the closest use case."],
      ["Read The Workflow", "See how it maps to your process."],
      ["Try It", "Start with the free plan."],
    ],
    faqs: [
      ["Is My Industry Listed?", "If not, the closest scenario usually applies."],
      ["Can I Combine Use Cases?", "Yes, one workspace can handle several."],
      ["Where Can I Try It?", "Sign up for the free Beginner plan."],
    ],
    example: ["Picking A Scenario (Illustrative)", ["A school IT lead opens the education page.", "Reads how devices are assigned.", "Compares it to their process.", "Starts a trial."]],
    benefits: ["Relevant guidance.", "Faster evaluation.", "Clear starting point."],
  }),
  "/solutions/departmental-consumables-control": mk({
    lead: "Keep departments supplied with toner, paper and parts while seeing who uses what.",
    problem: ["Supplies Vanish Without A Trace", "Departments take what they need and nobody counts until the cupboard is empty or a budget overruns."],
    solution: ["Stock Levels By Department", "Record quantities and cost per unit, set minimums and see usage by department and location."],
    caps: [
      ["Quantity Tracking", "Know what is on hand."],
      ["Minimum Thresholds", "Be warned before stock runs out."],
      ["Cost Per Unit", "Understand spending."],
      ["Usage By Department", "See who consumes what."],
      ["Usage By Location", "Compare sites."],
    ],
    steps: [
      ["Add Consumables", "Enter items and quantities."],
      ["Log Usage", "Record withdrawals by department."],
      ["Reorder On Alert", "Restock when minimums are reached."],
    ],
    faqs: [
      ["Can I Set Minimums?", "Yes, per item."],
      ["Can I See Costs?", "Yes, using cost per unit."],
      ["Is It Per Department?", "Usage can be reviewed by department and location."],
    ],
    example: ["Printer Paper (Illustrative)", ["Add paper reams with a minimum of ten.", "Finance logs five reams taken.", "A low-stock alert appears.", "Operations reorders and records the cost."]],
    benefits: ["No sudden stockouts.", "Fair cost allocation.", "Less hoarding."],
  }),
  "/solutions/distributed-field-team-audits": mk({
    lead: "Audit assets held by field teams across many sites without bringing everything back to the office.",
    problem: ["Assets Are Wherever The Team Is", "Vans, remote sites and home offices make central counts slow, and records go stale between visits."],
    solution: ["Scan Where The Asset Sits", "Field staff scan QR labels on location with the Android app or browser, and the register updates."],
    caps: [
      ["Mobile Scanning", "Scan labels from the Android app."],
      ["Scan Metadata", "Time, device and optional location."],
      ["Assigned Audit Areas", "Give each person their sites."],
      ["Discrepancy Review", "Compare scans with the register."],
      ["Central Visibility", "Managers see progress in one place."],
    ],
    steps: [
      ["Assign Sites", "Allocate scanners per area."],
      ["Scan In The Field", "Confirm assets where they are."],
      ["Resolve Differences", "Update the register centrally."],
    ],
    faqs: [
      ["Do Staff Need Training?", "Scanning a label is simple."],
      ["Is Location Captured?", "Optionally, if the browser allows it."],
      ["Are Audits On Every Plan?", "Audits are on the paid plans."],
    ],
    example: ["Regional Tool Audit (Illustrative)", ["A manager assigns three depots to technicians.", "Each scans tools at their depot.", "Two tools show up in the wrong depot.", "Records are corrected and the audit closed."]],
    benefits: ["Fewer trips.", "Fresher data.", "Clear progress."],
  }),
  "/solutions/it-onboarding-and-offboarding-gear": mk({
    lead: "Coordinate laptop provisioning for new hires and exit clearance for leavers between IT and HR.",
    problem: ["Joiners And Leavers Create Gaps", "Equipment is handed out informally and forgotten when staff leave, so devices go missing."],
    solution: ["Allocation From Day One To Exit", "Assign equipment to the person, record the handover and check it back in at offboarding."],
    caps: [
      ["Allocate To A User", "Record who holds each device."],
      ["Handover Record", "Note when equipment changes hands."],
      ["Exit Checklist", "Review everything assigned to a leaver."],
      ["Check-In", "Return equipment to available stock."],
      ["History", "See past holders of a device."],
    ],
    steps: [
      ["Prepare Gear", "Select and assign equipment."],
      ["Hand Over", "Record the allocation."],
      ["Collect At Exit", "Check items back in."],
    ],
    faqs: [
      ["Can I See What A Person Holds?", "Yes, through allocations."],
      ["What Happens After Return?", "The asset becomes available again."],
      ["Who Is It For?", "IT and HR teams."],
    ],
    example: ["A New Starter (Illustrative)", ["HR notifies IT of a start date.", "IT assigns a laptop and monitor.", "The employee collects them.", "At exit, both are checked in."]],
    benefits: ["Fewer lost devices.", "Clear exits.", "Faster setup."],
    prepare: [["Start And Leave Dates", "Time the handover."], ["Equipment Standard", "Defines the kit."], ["Owner List", "Shows who holds what."]],
  }),
  "/solutions/multi-company-group-governance": mk({
    lead: "Manage assets across several companies in a group while keeping access and approvals aligned to each entity.",
    problem: ["One Group, Many Rulebooks", "Subsidiaries hold their own assets and approval limits, yet leadership needs a coherent view."],
    solution: ["Company-Aware Records And Rules", "Keep assets organized by company and apply approval rules by company and amount."],
    caps: [
      ["Company Separation", "Assets belong to a specific company."],
      ["Approval Rules", "Set by company and amount."],
      ["Role-Based Access", "People see what their role allows."],
      ["Group Reporting", "Review records across entities."],
      ["Audit Trail", "Decisions remain on record."],
    ],
    steps: [
      ["Set Up Companies", "Create each entity."],
      ["Define Rules", "Set approvals and roles."],
      ["Review Centrally", "Report across the group."],
    ],
    faqs: [
      ["Can Companies Have Different Approvers?", "Yes, by company and amount rules."],
      ["Is Data Isolated Between Customers?", "Yes, requests are checked against your organization."],
      ["Which Plan?", "Check the plan comparison for company features."],
    ],
    example: ["Two Subsidiaries (Illustrative)", ["A group has two companies with different limits.", "Each submits purchase requests.", "Approvers differ per rule.", "Leadership reviews both together."]],
    benefits: ["Clear boundaries.", "Consistent governance.", "Group-wide visibility."],
  }),
};
