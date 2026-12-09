import type { RichPageContent } from "@/data/page-content";

type Cap = [string, string];

function build(o: {
  lead: string;
  problem: [string, string];
  solution: [string, string];
  caps: Cap[];
  steps: Cap[];
  faqs: [string, string][];
  example: [string, string[]];
  benefits: string[];
  prepare?: [string, string][];
}): Partial<RichPageContent> {
  const out: Partial<RichPageContent> = {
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
  };
  if (o.prepare) (out as { prepare?: [string, string][] }).prepare = o.prepare;
  return out;
}

export const OVERRIDES_4: Record<string, Partial<RichPageContent>> = {
  "/solutions/multi-location-workspace-equipment": build({
    lead: "Keep furniture and shared equipment accounted for across sites, floors and rooms, with one register that shows where each item sits.",
    problem: ["Equipment Spreads Faster Than Records", "Desks, monitors and meeting-room gear move between floors and offices. Each site keeps its own list, and nobody can say what the whole estate holds."],
    solution: ["One Register With Location Detail", "Record every item against its site and room, label it with a QR code and scan it when it moves, so the register follows the equipment."],
    caps: [
      ["Site And Room Locations", "Record where each item sits so a search shows the right floor or room."],
      ["QR Labels On Every Item", "Scan a label to open the record instead of searching a spreadsheet."],
      ["Transfers Between Sites", "Move an item to another location while its history stays attached."],
      ["Shared Equipment Custody", "Note who is responsible for items that belong to a room rather than a person."],
      ["Audit Cycles By Location", "Walk a floor and scan what is there to compare with the register."],
    ],
    steps: [
      ["Set Up Locations", "Add your sites, floors and rooms so items can be placed precisely."],
      ["Tag And Register", "Label furniture and shared equipment and record each item against its location."],
      ["Scan When Things Move", "Update the location whenever equipment is relocated or audited."],
    ],
    faqs: [
      ["Can One Account Cover Several Offices?", "Yes. Locations are recorded within your organization, so offices can be viewed together or one at a time."],
      ["Does Furniture Need A Label Too?", "That is your choice. Labelling items you want to count and move makes audits much quicker."],
      ["What Happens When Items Move Rooms?", "Record the transfer and the new location is saved with the item's earlier history."],
    ],
    example: ["A Floor Move At A Sample Firm", ["Filter the register to the third floor.", "Print labels for untagged items.", "Scan each item as it is carried to the new floor.", "Review anything not scanned before closing the move."]],
    benefits: ["Workplace teams see the whole estate in one place.", "Relocations leave a trail.", "Missing items show up during room walks."],
  }),

  "/support/android-app-installation-help": build({
    lead: "Step-by-step help for installing The Magic Tracker on an Android phone and keeping it up to date.",
    problem: ["Field Staff Get Stuck Before They Scan", "A blocked install or an outdated app means a technician cannot scan a label when it matters."],
    solution: ["A Clear Install And Update Path", "Follow the steps to allow installs from the browser, add the app and update it when a new release is offered."],
    caps: [
      ["Enabling Browser Installs", "Allow your browser to install the app if your device asks for permission."],
      ["Installing The App", "Add the app to your phone from the download or release page."],
      ["Updating To A New Release", "Check for a newer version and install it over the existing one."],
      ["Checking Camera Access", "Confirm the app can use the camera so scanning works."],
      ["Contacting Support", "Raise a Technical Issue ticket if the steps do not resolve the problem."],
    ],
    steps: [
      ["Allow The Install", "Open your device settings and permit installs from your browser if prompted."],
      ["Install The App", "Open the release link on the phone and follow the prompts."],
      ["Sign In And Test A Scan", "Sign in, grant camera access and scan one label."],
    ],
    faqs: [
      ["Why Does My Phone Warn About The Install?", "Android asks for permission when an app is installed from a browser rather than a store. Allow it for your browser if you trust the source."],
      ["How Do I Update The App?", "Download the newest release and install it over the current one."],
      ["The Camera Will Not Open. What Now?", "Check the app's camera permission in device settings, then see the browser compatibility page."],
    ],
    example: ["A New Technician's First Morning", ["Open the release link on the phone.", "Allow the install when Android asks.", "Sign in with the work account.", "Scan a test label to confirm the camera works."]],
    benefits: ["Staff can get scanning without waiting for IT.", "Updates are a routine step.", "Unresolved problems have a clear route to support."],
    prepare: [
      ["An Android Phone", "The app is installed on the device used in the field."],
      ["Your Work Sign-In", "You need it to open the app after installing."],
      ["Permission To Install", "Some managed phones restrict installs; check with your administrator."],
    ],
  }),

  "/support/browser-qr-scanning-compatibility": build({
    lead: "Camera permissions and browser guidance so anyone can scan a QR label from a phone or computer.",
    problem: ["A Scan That Will Not Start Wastes Time", "Most scanning trouble comes from a blocked camera permission or an unsuitable browser, not from the label."],
    solution: ["Check Permissions First", "Work through the permission and browser checks, then fall back on the app or a support ticket if needed."],
    caps: [
      ["Camera Permission Prompts", "Allow camera access when the browser asks."],
      ["Re-Enabling A Blocked Camera", "Change the site permission if you previously denied access."],
      ["Browser Choice", "Try another current browser if scanning will not start."],
      ["Label Condition", "Clean or reprint a label that is scratched or faded."],
      ["Using The Android App", "Use the app on a phone if the browser still struggles."],
    ],
    steps: [
      ["Allow The Camera", "Accept the permission prompt or re-enable it in site settings."],
      ["Retry In A Current Browser", "Switch browsers or update the one you use."],
      ["Check The Label", "Make sure the code is clean, flat and well lit."],
    ],
    faqs: [
      ["Why Is The Camera Blocked?", "A previous prompt may have been denied. Reset the site permission and reload the page."],
      ["Does Lighting Matter?", "Yes. Glare and dim light make codes harder to read."],
      ["Who Do I Contact If It Still Fails?", "Submit a Technical Issue ticket with your device and browser."],
    ],
    example: ["A Warehouse Scan That Fails", ["The browser shows no camera view.", "Open site settings and allow the camera.", "Reload and point at the label.", "Reprint the label if it is still unreadable."]],
    benefits: ["Most problems are fixed in a minute.", "Clear checks reduce support requests.", "Staff know when to reprint a label."],
    prepare: [
      ["A Device With A Camera", "Scanning needs a working camera."],
      ["A Current Browser", "Older browsers may not support camera access."],
      ["A Readable Label", "A damaged code cannot be scanned however good the setup."],
    ],
  }),

  "/support/support-categories-and-ticketing": build({
    lead: "An overview of the support categories (General, Technical Issue, Billing, Feature Request and Account) and how to raise a ticket in the right one.",
    problem: ["Requests Land With The Wrong Person", "A billing question sent as a technical fault waits in the wrong queue and slows the answer."],
    solution: ["Pick A Category When You Write", "Choose the category that fits so your message goes to the right team the first time."],
    caps: [
      ["General", "Questions about how the product or service works."],
      ["Technical Issue", "Something is not behaving as expected, such as scanning or sign-in."],
      ["Billing", "Questions about plans, invoices or payments."],
      ["Feature Request", "Ideas for improvements you would like considered."],
      ["Account", "Changes to your organization, users or access."],
    ],
    steps: [
      ["Choose A Category", "Select the one closest to your question."],
      ["Describe The Issue", "Include what you tried, your device and any message you saw."],
      ["Submit And Follow Up", "Send the ticket and reply with extra detail if asked."],
    ],
    faqs: [
      ["What If My Issue Fits Two Categories?", "Choose the main one and mention the other in your message."],
      ["What Should A Technical Ticket Include?", "Steps to reproduce, device, browser and any error shown."],
      ["Where Do I Submit A Ticket?", "Use the contact form on the Contact page."],
    ],
    example: ["Choosing The Right Category", ["A user cannot scan on one phone: Technical Issue.", "A finance lead asks about an invoice: Billing.", "An admin wants to add a colleague: Account.", "A manager suggests a new report: Feature Request."]],
    benefits: ["Faster routing of requests.", "Better detail on first contact.", "Ideas are collected separately from faults."],
  }),

  "/the-magic-tracker-vs-spreadsheets-vs-cmms": build({
    lead: "A side-by-side look at spreadsheets, full CMMS systems and The Magic Tracker, so you can judge which fits how your team works.",
    problem: ["Two Familiar Options, Neither Quite Right", "Spreadsheets are easy but drift out of date. Maintenance systems are thorough but can be heavy for teams who mainly need to know what they own and where it is."],
    solution: ["A Live Register Between Them", "The Magic Tracker keeps a shared register with QR labels, allocation, maintenance and audit, without a long implementation."],
    caps: [
      ["Spreadsheets", "Flexible and familiar, but edits are manual and history is easily lost."],
      ["Full CMMS", "Built around work orders and maintenance depth, which suits plant-heavy operations."],
      ["The Magic Tracker", "QR-based tracking, allocation, maintenance, audits and reporting in one place."],
      ["Setup Effort", "Compare how long each approach takes before it is useful."],
      ["Who Maintains The Data", "Consider who keeps each option accurate over time."],
    ],
    steps: [
      ["List Your Needs", "Write down what you must track and who needs access."],
      ["Compare Against The Table", "Check each option against your list."],
      ["Try A Small Set", "Register a few assets to see how it feels in practice."],
    ],
    faqs: [
      ["Does The Magic Tracker Replace A CMMS?", "It depends on your needs. It covers scheduled maintenance for assets, but check whether you need deeper work-order features."],
      ["Can We Import From A Spreadsheet?", "Yes. See the spreadsheet migration workflow."],
      ["Is A Spreadsheet Ever Enough?", "For a handful of items, it can be. It becomes hard to trust as the number and the people grow."],
    ],
    example: ["An Evaluation At A Sample Company", ["List the 300 items and teams involved.", "Mark which options give scanning and history.", "Import a sample sheet into a trial.", "Decide based on what the team actually used."]],
    benefits: ["A clearer decision with less guesswork.", "Needs are written down before choosing.", "A trial uses your own data."],
  }),

  "/workflows": build({
    lead: "Start-to-finish operational workflows supported by The Magic Tracker, from onboarding and rollout to repair, audit and disposal.",
    problem: ["Processes Live In People's Heads", "Handovers, repairs and write-offs work until the person who knows the steps is away."],
    solution: ["Documented Paths Tied To Records", "Each workflow shows the steps, who does them and what is recorded in the register."],
    caps: [
      ["Onboarding And Migration", "Organization onboarding and spreadsheet-to-register migration."],
      ["People Flows", "New joiner provisioning, offboarding, request and allocate, and HR sync."],
      ["Rollout And Transfers", "Bulk QR tagging, inter-branch transfers and inter-company reassignment."],
      ["Maintenance And Repair", "Preventive maintenance and start-to-finish repair."],
      ["Audit And Finance", "Audit cycles, discrepancy remediation, depreciation review and disposal."],
      ["Risk And Procurement", "Loss and damage recovery, procurement to asset and consumable replenishment."],
    ],
    steps: [
      ["Pick The Workflow", "Choose the one that matches the job in front of you."],
      ["Check What To Prepare", "Each page lists what you need before you start."],
      ["Follow And Record", "Work through the steps and record the outcome in the register."],
    ],
    faqs: [
      ["Do I Need To Use Every Workflow?", "No. Start with the one that solves your biggest problem."],
      ["Can Workflows Be Adapted?", "Yes. Treat them as a starting point for your own procedure."],
      ["Where Should A New Team Begin?", "The organization onboarding workflow is a good first step."],
    ],
    example: ["Choosing A First Workflow", ["IT is tagging a new office: bulk QR tagging.", "Finance is closing the month: depreciation review.", "Facilities has a broken printer: repair workflow.", "Review the others once the first runs smoothly."]],
    benefits: ["Shared procedures that survive staff changes.", "Fewer missed steps.", "Records stay up to date as work happens."],
  }),

  "/workflows/bulk-qr-tagging-and-rollout": build({
    lead: "Generate, print and apply QR labels across offices and campuses so a large estate is tagged in an organized sweep.",
    problem: ["Tagging Stalls On Logistics", "Printing, matching and sticking hundreds of labels turns into a mess if nobody plans the order."],
    solution: ["Batch Labels, Planned By Area", "Filter the register to an area, print the batch, apply labels and scan to confirm."],
    caps: [
      ["Filtered Selection", "Choose the assets for one floor, room or delivery."],
      ["Batch Printing", "Generate labels together and print them in one run, within your plan limits."],
      ["Scan To Confirm", "Scan a label after applying it to confirm the match."],
      ["Progress By Area", "Work through locations one at a time so nothing is skipped."],
      ["Reprints", "Replace damaged or misplaced labels without recreating the asset."],
    ],
    steps: [
      ["Plan The Sweep", "Divide the estate by site, floor or room."],
      ["Print And Apply", "Print adhesive labels for the area and stick them in room order."],
      ["Scan And Record", "Scan each label to confirm it matches the item."],
    ],
    faqs: [
      ["What Label Stock Should We Use?", "Choose adhesive stock suited to the surface and conditions."],
      ["Can We Tag In Stages?", "Yes. Do one area at a time."],
      ["What If A Label Is Damaged?", "Reprint it and apply the new one."],
    ],
    example: ["Tagging A Sample Campus", ["Split the campus into buildings.", "Print labels for the first building.", "Apply and scan floor by floor.", "Move to the next building."]],
    benefits: ["Tagging is organized and trackable.", "Labels match the right items.", "Large estates are covered in stages."],
    prepare: [
      ["A Registered Asset List", "Labels are generated from records, so register items first."],
      ["Label Stock And A Printer", "Adhesive labels suited to the surfaces will last longer."],
      ["A Plan By Area", "Working in order avoids missed items."],
      ["Helpers With Phones", "Scanning each label confirms it is applied correctly."],
    ],
  }),

  "/workflows/depreciation-period-review": build({
    lead: "Review book values and export depreciation schedules ready for the accounting close.",
    problem: ["Month-End Needs Numbers Nobody Trusts", "Finance rebuilds depreciation from a purchase list that is missing recent additions and disposals."],
    solution: ["Review From The Register", "Check book values by category, correct anything that looks wrong and export the schedule."],
    caps: [
      ["Book Value Review", "See current values for assets in the period."],
      ["Useful Life By Category", "Review the default life assigned to each category."],
      ["Schedule Export", "Export depreciation schedules for your accounting process."],
      ["Additions And Disposals", "Confirm new purchases and write-offs are recorded before the close."],
      ["Exceptions Check", "Spot items with missing cost or purchase date."],
    ],
    steps: [
      ["Confirm Records", "Check that additions and disposals for the period are in the register."],
      ["Review Values", "Scan book values by category for outliers."],
      ["Export The Schedule", "Download the schedule and pass it to accounting."],
    ],
    faqs: [
      ["Who Should Run This Review?", "Usually finance, with input from asset administrators."],
      ["What If A Cost Is Missing?", "Update the record before exporting."],
      ["Does It Replace Our Accounting System?", "No. It supplies the asset data your accounting process uses."],
    ],
    example: ["A Quarter-End Review", ["List assets added this quarter.", "Check categories with large value changes.", "Fix two items with missing purchase dates.", "Export the schedule for the close."]],
    benefits: ["Fewer surprises at close.", "One source for asset values.", "Cleaner data handed to accountants."],
    prepare: [
      ["Purchase Cost And Date On Each Asset", "Depreciation depends on these fields."],
      ["Useful Life Per Category", "Defaults drive the schedule."],
      ["Recorded Disposals", "Write-offs must be in the register to leave the schedule."],
    ],
  }),

  "/workflows/loss-and-damage-recovery-process": build({
    lead: "Report an incident, investigate, file an insurance claim and log recovery so no loss is left open.",
    problem: ["Incidents Fade Before They Close", "Reports are made, a claim may or may not be filed and the record never says how it ended."],
    solution: ["One Incident Trail", "Log the incident on the asset, move it through investigation and record the claim and any recovery."],
    caps: [
      ["Incident Report", "Log what happened, when and where against the asset."],
      ["Custody Check", "Review allocation history to see who last held it."],
      ["Status Updates", "Move the incident through investigation stages."],
      ["Claim Details", "Record insurance claims and amounts."],
      ["Recovery And Reinstatement", "Note recovered amounts and reinstate items that turn up."],
    ],
    steps: [
      ["Report", "Open an incident against the asset with the known facts."],
      ["Investigate And Claim", "Check history, update status and record any claim."],
      ["Log Recovery And Close", "Record what was recovered and close the incident."],
    ],
    faqs: [
      ["Who Should Report An Incident?", "Anyone who notices it, with the asset owner or manager following up."],
      ["What If The Item Is Found?", "Reinstate it and note the outcome."],
      ["Can Finance See The Outcome?", "Yes. Claimed and recovered amounts are recorded."],
    ],
    example: ["A Stolen Laptop At A Sample Office", ["Report the theft against the laptop.", "Check who held it last.", "Record the police and insurance references.", "Log the payout and close the incident."]],
    benefits: ["Losses end with a recorded outcome.", "Repeat issues are easier to see.", "Claims are tracked, not forgotten."],
    prepare: [
      ["Asset And Custodian Details", "They show who held the item."],
      ["Incident Facts", "Time, place and circumstances help the investigation."],
      ["Insurance Contact", "Know who files claims in your organization."],
    ],
  }),

  "/workflows/procurement-request-to-asset": build({
    lead: "Approve purchase requests and register received equipment so what is bought ends up on the register.",
    problem: ["Purchases Do Not Become Assets", "Equipment is requested, ordered and delivered, yet it reaches users without ever being recorded."],
    solution: ["Request To Record In One Path", "Raise a request, approve it, and register the item on arrival with its label and details."],
    caps: [
      ["Purchase Requests", "Raise and review requests for new equipment."],
      ["Approval", "A manager or approver accepts or declines before ordering."],
      ["Vendor Details", "Link the purchase to the supplier."],
      ["Register On Arrival", "Create the asset record when goods are received."],
      ["Label And Allocate", "Tag the item and hand it to its user."],
    ],
    steps: [
      ["Request And Approve", "Submit the request and obtain approval."],
      ["Order And Receive", "Place the order and check the delivery."],
      ["Register And Label", "Create the asset, print its label and allocate it."],
    ],
    faqs: [
      ["Who Approves A Request?", "Whoever your organization assigns the role to."],
      ["When Should The Asset Be Created?", "When the goods arrive, so the record matches what you hold."],
      ["Can Invoices Be Attached?", "Yes, keep the invoice with the asset record."],
    ],
    example: ["Ordering Ten Monitors", ["A team lead requests ten monitors.", "The manager approves.", "Delivery arrives and is checked.", "Register each monitor, label it and allocate."]],
    benefits: ["Purchases are accounted for from day one.", "Approvals are on record.", "Receiving is a clear step."],
    prepare: [
      ["Approver Roles", "Decide who approves requests."],
      ["Vendor List", "Having suppliers on file speeds ordering."],
      ["Category And Cost Details", "Needed to register assets on arrival."],
    ],
  }),

  "/workflows/start-to-finish-repair-workflow": build({
    lead: "Triage repair priority, obtain estimate approval, route to a vendor and close the job on the asset's record.",
    problem: ["Repairs Disappear Into Email", "A broken item is sent out, nobody tracks the cost and it comes back with no record."],
    solution: ["A Repair Trail On The Asset", "Log the fault, approve the estimate, send it to a vendor and record the outcome."],
    caps: [
      ["Fault Logging", "Record the problem against the asset."],
      ["Priority Triage", "Decide how urgent the repair is."],
      ["Estimate Approval", "Review the estimate before work starts."],
      ["Vendor Routing", "Send the item to the chosen supplier."],
      ["Closure And Cost", "Record completion and what was spent."],
    ],
    steps: [
      ["Log And Triage", "Report the fault and set its priority."],
      ["Approve And Route", "Approve the estimate and send to the vendor."],
      ["Receive And Close", "Check the repaired item, record the cost and close."],
    ],
    faqs: [
      ["Who Approves Estimates?", "The person your organization assigns."],
      ["Where Does The Item Appear While Away?", "Its status shows it is under repair."],
      ["Can We See Repair Costs Later?", "Yes. Costs stay with the asset record."],
    ],
    example: ["A Failed Printer", ["Log the fault and set it as high priority.", "Approve the vendor's estimate.", "Send the printer out.", "Record the cost and close on return."]],
    benefits: ["Repairs have an owner and a status.", "Costs are visible per asset.", "Items are not lost in transit."],
    prepare: [
      ["A Vendor Contact", "You need a supplier to route repairs to."],
      ["An Approver", "Someone must authorize estimates."],
      ["Fault Details", "A clear description speeds triage."],
    ],
  }),
};
