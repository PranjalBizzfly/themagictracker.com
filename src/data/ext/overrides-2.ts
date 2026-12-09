import type { RichPageContent } from "@/data/page-content";

type Cap = [string, string];

function entry(o: {
  lead: string;
  problem: [string, string];
  solution: [string, string];
  caps: Cap[];
  steps: Cap[];
  faqs: Cap[];
  example: [string, string[]];
  benefits: string[];
  prepare?: Cap[];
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

export const OVERRIDES_2: Record<string, Partial<RichPageContent>> = {
  "/guides/scheduling-pdf-and-excel-reports": entry({
    lead: "Set up daily, weekly or monthly report emails so the right people receive a PDF or Excel file without anyone exporting it by hand.",
    problem: ["Reports Depend On Someone Remembering", "A monthly pack gets sent when a person has time. When that person is away, finance and managers simply do not receive it."],
    solution: ["Choose A Cadence And Recipients Once", "Pick daily, weekly or monthly, choose PDF or Excel, and list recipients with To, CC and BCC. Scheduled reporting is a paid-plan feature."],
    caps: [
      ["Daily, Weekly Or Monthly", "Pick the cadence that matches how often the audience acts on the report."],
      ["PDF Or Excel Attachments", "PDF suits reading and filing; Excel suits further analysis."],
      ["To, CC And BCC", "Address the report the way you would a normal email."],
      ["Gmail Or Your Own SMTP", "Reports go out through the mail setup your organization has configured."],
      ["Paid-Plan Feature", "Scheduled reports are not part of the free Beginner plan."],
    ],
    steps: [
      ["Decide The Audience", "Agree who needs the report and what they will do with it."],
      ["Configure The Schedule", "Choose cadence, format and recipient fields."],
      ["Review The First Delivery", "Check the first email with the recipients and adjust."],
    ],
    faqs: [
      ["Which Plans Include Scheduling?", "Scheduled reports are available on paid plans, not on the free Beginner plan."],
      ["Can I Copy Someone Without Showing Them?", "Yes, use BCC alongside To and CC."],
      ["Why Did A Report Not Arrive?", "Check the mail configuration first, then the recipient addresses and spam folders."],
    ],
    example: ["A Weekly Operations Summary (Illustrative)", ["Choose a weekly cadence for Monday morning.", "Select Excel so the operations lead can filter it.", "Add the lead in To and a manager in CC.", "Review the first delivery and trim the content if needed."]],
    benefits: ["Reports arrive on time without manual exports.", "Recipients get the format they actually use.", "The routine survives holidays and staff changes."],
    prepare: [
      ["Recipient List", "Decide who receives it and who is only copied."],
      ["Mail Configuration", "Reports are sent through Gmail or your SMTP server."],
      ["Preferred Format", "PDF and Excel serve different readers."],
    ],
  }),
  "/integrations/assets-endpoint": entry({
    lead: "Query and synchronize asset records programmatically through the REST API, for developers connecting other systems to The Magic Tracker.",
    problem: ["Asset Data Gets Copied By Hand Between Systems", "When another tool needs the asset list, someone exports a file and pastes it in, and the copy is stale immediately."],
    solution: ["A REST Endpoint For Asset Records", "Developers can read and synchronize asset records over REST, with requests checked on our server against your organization."],
    caps: [
      ["Programmatic Asset Access", "Read asset records from your own scripts and tools."],
      ["Synchronization", "Keep another system's asset list aligned with the register."],
      ["Organization Checks", "Every request is checked against your organization, so nobody sees another company's data."],
      ["Part Of The Product Family", "The REST API sits alongside the web app, Android app and browser scanner."],
    ],
    steps: [
      ["Define What You Need", "Decide which asset fields the other system requires."],
      ["Build And Test The Integration", "Call the endpoint from a development environment first."],
      ["Monitor And Maintain", "Check results regularly and handle changes in your own code."],
    ],
    faqs: [
      ["Who Is This For?", "Developers and technical admins connecting systems."],
      ["Is Data From Other Organizations Visible?", "No. Requests are checked against your organization on our server."],
      ["Where Are The Technical Details?", "Contact support for specifics beyond what this page states."],
    ],
    example: ["Feeding An Internal Dashboard (Illustrative)", ["A developer lists the asset fields the dashboard needs.", "A script reads the records through the endpoint.", "The dashboard shows them next to other data.", "The script runs on a schedule to stay current."]],
    benefits: ["Fewer manual exports.", "One register behind several tools.", "Access remains scoped to your organization."],
  }),
  "/integrations/automated-pdf-and-excel-delivery": entry({
    lead: "How scheduled reports are produced as formatted PDF and Excel attachments and delivered by email.",
    problem: ["Formatting Reports Is Repeated Work", "Someone exports, tidies, attaches and sends the same report each period, and the format varies from person to person."],
    solution: ["Formatted Attachments Generated For You", "Scheduled emails carry PDF or Excel attachments generated from your records, sent to the recipients you choose."],
    caps: [
      ["PDF For Reading", "A fixed layout that is easy to file and share."],
      ["Excel For Analysis", "Rows people can filter, sort and build on."],
      ["Email Delivery", "Attachments are sent through Gmail or your organization's SMTP server."],
      ["Recipient Control", "Use To, CC and BCC fields."],
      ["Paid-Plan Feature", "Available on paid plans."],
    ],
    steps: [
      ["Pick The Format", "Choose PDF, Excel or both for the audience."],
      ["Set The Schedule", "Daily, weekly or monthly."],
      ["Confirm Delivery", "Check the first email arrives and opens correctly."],
    ],
    faqs: [
      ["Which Format Should Finance Get?", "Excel is usually better if they will analyze it; PDF if they only file it."],
      ["Do I Need My Own Mail Server?", "Either Gmail or your own SMTP server can be configured."],
      ["Is It Free?", "Scheduled delivery is a paid-plan feature."],
    ],
    example: ["Monthly Finance Delivery (Illustrative)", ["Finance asks for a month-end asset report.", "A monthly schedule with an Excel attachment is set.", "The finance lead is added to To.", "The first email is checked and approved."]],
    benefits: ["Consistent formatting every period.", "No manual attaching and sending.", "Readers get the format they prefer."],
  }),
  "/integrations/data-portability-and-backups": entry({
    lead: "Export your organization's full records in standard CSV and Excel formats so you always hold a copy of your own data.",
    problem: ["Being Locked Into A Tool Is A Risk", "If records can only be read inside one product, leaving or auditing becomes difficult and a copy is hard to keep."],
    solution: ["Standard Exports You Control", "Records belong to your organization and can be exported as CSV or Excel at any time."],
    caps: [
      ["CSV Export", "A plain format that almost any system can read."],
      ["Excel Export", "A ready-to-open workbook for review."],
      ["Full Organization Records", "Export covers your organization's own data."],
      ["Customer Data Ownership", "Records your organization enters remain yours."],
    ],
    steps: [
      ["Choose The Records", "Decide which data you want a copy of."],
      ["Export", "Download the file in CSV or Excel."],
      ["Store It Safely", "Keep the copy under your own retention policy."],
    ],
    faqs: [
      ["Can I Export Anytime?", "Yes, records can be exported via CSV or Excel."],
      ["Is This A Replacement For Our Own Backup Policy?", "It gives you a copy; how often you keep one is your organization's decision."],
      ["Who Can Export?", "Access follows each person's role."],
    ],
    example: ["A Quarterly Archive (Illustrative)", ["IT schedules a quarterly reminder.", "An admin exports the records to Excel.", "The file is stored in the company archive.", "The date is noted for compliance."]],
    benefits: ["No dependence on one tool.", "Easy hand-offs to auditors.", "A copy under your control."],
    prepare: [
      ["Retention Policy", "Decide how long copies are kept."],
      ["Storage Location", "Choose where exports are stored securely."],
      ["Responsible Admin", "Name who performs and records each export."],
    ],
  }),
  "/integrations/gmail-email-integration": entry({
    lead: "Send notifications and scheduled reports through a Gmail account configured by your workspace admin.",
    problem: ["Alerts From An Unknown Sender Get Ignored", "Messages that do not look like they come from your organization are easy to miss or mistrust."],
    solution: ["Mail Sent Through Your Gmail Setup", "Gmail is supported as a mail option for notifications and scheduled reports, so messages come from an address your people recognize."],
    caps: [
      ["Gmail As Mail Option", "Use Gmail instead of your own SMTP server."],
      ["Notifications", "Service emails use the configured mail setup."],
      ["Scheduled Reports", "PDF and Excel reports are sent the same way."],
      ["Admin-Controlled", "Configured by workspace admins."],
    ],
    steps: [
      ["Prepare The Gmail Account", "Decide which account will send messages."],
      ["Configure It In The Workspace", "Enter the details as an admin."],
      ["Send A Test", "Confirm a message arrives."],
    ],
    faqs: [
      ["Do I Have To Use Gmail?", "No, your organization's own SMTP server also works."],
      ["Who Can Set It Up?", "Workspace admins."],
      ["Messages Do Not Arrive?", "Check the credentials and settings, then your spam folders."],
    ],
    example: ["Switching To Gmail (Illustrative)", ["An admin picks a shared sender account.", "The Gmail details are entered in settings.", "A test message is sent.", "Scheduled reports then use the same sender."]],
    benefits: ["Recognizable sender.", "Quick setup without a mail server.", "One route for alerts and reports."],
    prepare: [
      ["Sender Account", "Pick the Gmail account that will send."],
      ["Admin Access", "Only admins can change mail settings."],
      ["Test Recipient", "Someone to confirm delivery."],
    ],
  }),
  "/integrations/hr-sync-logs-and-troubleshooting": entry({
    lead: "Inspect every HR synchronization run, see which records matched and read the errors when something does not.",
    problem: ["A Silent Sync Failure Leaves Stale People Data", "If a joiner or leaver does not arrive, allocations point at the wrong person and nobody knows why."],
    solution: ["A Log Of Every Run", "Each synchronization run is listed with matched records and errors so admins can see what happened and correct the cause."],
    caps: [
      ["Run History", "Every HR sync run is recorded."],
      ["Matched Records", "See which people were matched."],
      ["Error Details", "Read what failed rather than guessing."],
      ["Admin-Facing", "Aimed at IT admins diagnosing problems."],
    ],
    steps: [
      ["Open The Sync Log", "Find the run in question."],
      ["Read Matches And Errors", "Compare what was expected to what happened."],
      ["Correct And Re-Check", "Fix the source data or settings and review the next run."],
    ],
    faqs: [
      ["Where Do I See Failed Runs?", "In the sync log, with their errors."],
      ["Who Should Review It?", "IT admins responsible for the HR connection."],
      ["Why Is A Person Missing?", "Compare their details with the matched records in the run."],
    ],
    example: ["A Missing New Joiner (Illustrative)", ["HR says a new colleague was added.", "The admin opens the latest run.", "The error shows the record could not be matched.", "The source detail is corrected and the next run is checked."]],
    benefits: ["Faster diagnosis.", "Accurate people data behind allocations.", "A clear trail of what ran."],
  }),
  "/integrations/multi-currency-and-locale-settings": entry({
    lead: "Show prices, currencies and dates the way your organization uses them.",
    problem: ["Mixed Formats Cause Misreadings", "A date written the other way round or a price without the right currency leads to wrong decisions in global teams."],
    solution: ["Preferences Set Per Organization", "Currency and locale are configured for your organization so costs and dates display consistently."],
    caps: [
      ["Currency Per Organization", "Prices appear in the currency you choose."],
      ["Locale Date Formats", "Dates follow your regional convention."],
      ["Consistent Display", "The same setting applies across records."],
      ["Admin Setting", "Configured once for the organization."],
    ],
    steps: [
      ["Choose Currency", "Select the currency your finance team uses."],
      ["Choose Locale", "Set the regional date format."],
      ["Review Records", "Check a few assets display as expected."],
    ],
    faqs: [
      ["Is It Set Per Person?", "It is set for the organization."],
      ["Does It Convert Old Prices?", "Confirm how existing values appear after any change before relying on them."],
      ["Who Changes It?", "Admins."],
    ],
    example: ["Aligning With Finance (Illustrative)", ["Finance reports in one currency.", "An admin sets that currency.", "The locale date format is chosen.", "A sample asset is checked."]],
    benefits: ["Fewer misreadings.", "Reports match finance conventions.", "One setting for everyone."],
  }),
  "/integrations/optional-ai-features-openai": entry({
    lead: "Understand how optional OpenAI-assisted invoice reading works, and why a person always reviews the result.",
    problem: ["Typing Asset Details From Invoices Is Slow", "Copying names, serials and costs from an invoice invites typos and takes time."],
    solution: ["Suggestions You Review Before Saving", "An optional AI feature uses an OpenAI model to suggest asset details read from an invoice. Users review them before saving."],
    caps: [
      ["Optional", "The feature is not required to use the platform."],
      ["Invoice Reading", "Asset details can be suggested from an invoice."],
      ["Human Review", "Suggestions may be incomplete or wrong, so users check them."],
      ["OpenAI Model", "The feature uses an OpenAI model."],
    ],
    steps: [
      ["Upload An Invoice", "Provide the document."],
      ["Review The Suggestions", "Correct any field that is wrong."],
      ["Save The Record", "Only reviewed details are saved."],
    ],
    faqs: [
      ["Is AI Required?", "No, it is optional."],
      ["Are Suggestions Always Correct?", "No. They may be incomplete or wrong and must be reviewed."],
      ["Who Should Decide On Using It?", "Security and admins can assess it against your policy."],
    ],
    example: ["Adding A Purchase (Illustrative)", ["An invoice for new monitors arrives.", "The feature suggests details.", "The user fixes one serial.", "The record is saved."]],
    benefits: ["Less typing.", "A person stays in control.", "Opt in only if it suits you."],
  }),
  "/integrations/organization-email-routing": entry({
    lead: "Configure sender identities and routing rules for transactional alerts, aimed at platform admins.",
    problem: ["Alerts Reach The Wrong Inbox Or Look Untrustworthy", "Without controlled sender details, alerts can confuse recipients or get ignored."],
    solution: ["Configured Sender Identity", "Admins set the sender and routing behind alerts so recipients recognize them."],
    caps: [
      ["Sender Identities", "Choose how messages appear."],
      ["Routing Rules", "Control where alerts go."],
      ["Transactional Alerts", "Applies to service emails."],
      ["Works With Gmail Or SMTP", "Both mail options are supported."],
    ],
    steps: [
      ["Pick A Sender", "Decide the identity recipients will see."],
      ["Set Routing", "Define who receives which alerts."],
      ["Test", "Send a sample and check inboxes."],
    ],
    faqs: [
      ["Who Configures This?", "Platform admins."],
      ["Can I Use Gmail?", "Yes."],
      ["Alerts Missing?", "Check the sender setup, routing and spam folders."],
    ],
    example: ["Separating Alert Recipients (Illustrative)", ["Admins choose a company sender.", "Maintenance alerts go to the facilities team.", "A test is sent.", "Recipients confirm."]],
    benefits: ["Trusted sender.", "Alerts reach the right people.", "Fewer ignored emails."],
    prepare: [
      ["Sender Address", "Choose a recognizable address."],
      ["Recipient Groups", "Know who needs which alert."],
      ["Mail Provider", "Gmail or SMTP must be ready."],
    ],
  }),
  "/integrations/protected-file-access": entry({
    lead: "Uploaded photos and documents open only for signed-in members of your organization.",
    problem: ["A Shared Link Can Travel Too Far", "If a file link works for anyone, an invoice or photo can leak outside the company."],
    solution: ["Files Served Only To Members", "Files are served after checking that the person is signed in and belongs to the organization."],
    caps: [
      ["Sign-In Required", "Files do not open for anonymous visitors."],
      ["Organization Checks", "Access is limited to your organization."],
      ["Photos And Documents", "Applies to uploaded files."],
      ["Reviewer-Friendly", "Security reviewers can see the principle."],
    ],
    steps: [
      ["Upload A File", "Attach it to an asset."],
      ["Open It Signed In", "A member opens it normally."],
      ["Test Signed Out", "Confirm it does not open."],
    ],
    faqs: [
      ["Can Outsiders Open A File?", "Not without being signed in as a member."],
      ["Does It Cover Documents?", "Yes, photos and documents."],
      ["Where Is The Wider Policy?", "See the data isolation policy."],
    ],
    example: ["Checking A Warranty Scan (Illustrative)", ["A warranty PDF is attached.", "A colleague opens it signed in.", "A reviewer tries the link signed out.", "Access is denied."]],
    benefits: ["Less leakage risk.", "Simple to verify.", "Consistent with isolation."],
  }),
  "/integrations/zero-install-browser-qr-scanner": entry({
    lead: "Any smartphone camera can open asset pages and issue reporting without installing an app.",
    problem: ["Installing An App Slows Everyone Down", "A visitor or occasional user will not download an app just to report a fault."],
    solution: ["Scan With The Camera You Already Have", "Scanning a QR label opens the asset page in the browser. Browser scanning is fine for occasional use, less so for large audits."],
    caps: [
      ["No Install", "Works through the phone camera and browser."],
      ["Asset Pages", "Opens the asset's page."],
      ["Issue Reporting", "Report a problem from the scan."],
      ["For All Users", "Staff and occasional users."],
    ],
    steps: [
      ["Scan The Label", "Point the camera at the QR code."],
      ["Open The Page", "The asset page loads."],
      ["Report Or Check", "Review details or report an issue."],
    ],
    faqs: [
      ["Do I Need The Android App?", "Not for occasional scanning."],
      ["Good For Full Audits?", "The Android app suits large rounds better."],
      ["Do I Need To Sign In?", "Asset access follows your organization's access rules."],
    ],
    example: ["Reporting A Faulty Printer (Illustrative)", ["A colleague scans the label.", "The page opens in the browser.", "They report the fault.", "Facilities picks it up."]],
    benefits: ["No setup for users.", "Faster fault reports.", "Lower barrier to adoption."],
  }),
  "/legal-centre/organization-data-isolation-policy": entry({
    lead: "How server-side tenant checks isolate every organization's records from every other.",
    problem: ["Shared Software Raises A Fair Question", "Many companies use one service, so customers want assurance that one cannot see another's data."],
    solution: ["Checked On Our Server For Every Request", "Every request is checked on our server against your organization so nobody sees another company's data."],
    caps: [
      ["Server-Side Checks", "Isolation is enforced on the server."],
      ["Organization Scoping", "Records are only served to members of your organization."],
      ["Files Included", "Protected file access follows the same rule."],
      ["Role-Based Access", "Within the organization, access follows roles."],
    ],
    steps: [
      ["Request Is Made", "A signed-in user asks for a record."],
      ["Organization Is Checked", "The server confirms it belongs to their organization."],
      ["Record Is Served", "Only then is it returned."],
    ],
    faqs: [
      ["Can Another Customer See Our Data?", "No. Requests are checked against organization."],
      ["Does This Cover Files?", "Yes, see Protected File Access."],
      ["Who Should Read This?", "Security and legal reviewers."],
    ],
    example: ["A Security Questionnaire (Illustrative)", ["A reviewer asks how tenants are separated.", "The policy is shared.", "They check the server-side check statement.", "Follow-up goes to support."]],
    benefits: ["Clear answer for reviewers.", "Consistent isolation.", "Trust for customers."],
  }),
  "/our-product-family": entry({
    lead: "An overview of The Magic Tracker web platform, Android app, browser scanner and REST API.",
    problem: ["One Tool Rarely Fits Every Situation", "Office staff, field teams and developers each need a different way into the same records."],
    solution: ["Four Ways In To One Register", "The web platform, Android app, browser scanner and REST API all work with your organization's records."],
    caps: [
      ["Web Platform", "The main workspace for managing assets."],
      ["Android App", "For scanning and field work."],
      ["Browser Scanner", "Zero-install scanning from any smartphone camera."],
      ["REST API", "Programmatic access for developers."],
      ["One Register", "All surfaces draw on the same records."],
    ],
    steps: [
      ["Start On The Web", "Set up assets and labels."],
      ["Add Scanning", "Use the browser scanner or Android app."],
      ["Connect Systems", "Use the REST API if you need it."],
    ],
    faqs: [
      ["Do I Need All Four?", "No, use what fits."],
      ["Is The Data Shared?", "Yes, they use your organization's records."],
      ["Which Is Best For Audits?", "The Android app suits large rounds."],
    ],
    example: ["A Mixed Team (Illustrative)", ["Admins work in the web platform.", "Field staff use the Android app.", "Visitors scan with the browser.", "A developer reads records through the API."]],
    benefits: ["Right tool per role.", "One source of truth.", "Grow into more surfaces over time."],
  }),
  "/platform/dead-assets-and-write-offs": entry({
    lead: "Track written-off, retired and disposed assets with their depreciated value.",
    problem: ["Retired Assets Vanish From The Record", "Deleting a record erases the evidence of what happened and what it was worth."],
    solution: ["Retirements Recorded, Not Assumed", "Write-offs, retirements and disposals are recorded with depreciated value, and reinstatement is possible."],
    caps: [
      ["Write-Offs", "Record assets removed from service."],
      ["Retirements", "Mark end of use."],
      ["Disposals", "Record how the asset left."],
      ["Depreciated Value", "See value at the time."],
      ["Reinstatement", "Bring an asset back if needed."],
    ],
    steps: [
      ["Identify The Asset", "Find the record to retire."],
      ["Record The Outcome", "Write off, retire or dispose."],
      ["Review The Value", "Check depreciated value for finance."],
    ],
    faqs: [
      ["Should We Delete The Record?", "No, keep it as evidence."],
      ["Are Figures Accounting Advice?", "No, they are tools to help you."],
      ["Can An Asset Be Reinstated?", "Yes."],
    ],
    example: ["Retiring An Old Laptop (Illustrative)", ["A laptop fails beyond repair.", "It is written off.", "Its depreciated value is reviewed.", "The record stays for audit."]],
    benefits: ["Clear audit trail.", "Finance sees value.", "No lost history."],
  }),
};
