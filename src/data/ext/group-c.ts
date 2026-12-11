import type { ExtPage } from "../extended-types";

export const GROUP_C: ExtPage[] = [
  {
    slug: "/trust-centre",
    title: "Trust Centre",
    category: "Trust & Security Centre",
    parent: "/trust-centre",
    audience: "Security reviewers, procurement teams and administrators assessing The Magic Tracker.",
    purpose: "Gather in one place how The Magic Tracker protects customer data and where to find the detail.",
    lead: "The Trust Centre points to the practical controls behind The Magic Tracker and the pages that explain them. It is written for people who need to review the product before they rely on it.",
    problem: ["Reviews Need Facts, Not Slogans", "Security and procurement teams often have to piece together answers from several documents. Vague claims make a review slower and harder to defend."],
    solution: ["One Starting Point For The Evidence", "This hub links to the pages on security, data ownership, role-based access and the audit trail. Anything not published here can be requested in writing from contact@themagictracker.com."],
    capabilities: [
      { title: "Organization-Isolated Data", detail: "Every request is checked on the server so one organization cannot reach another's records." },
      { title: "Protected Sign-In", detail: "Passwords are hashed with one-way hashing and traffic is carried over HTTPS." },
      { title: "Role-Based Access", detail: "Permissions are set by role, so people see and change only what their job needs." },
      { title: "Activity Log", detail: "Every change is recorded so you can see who did what and when." }
    ],
    steps: [
      { title: "Read The Controls", detail: "Start with the security and data ownership pages to see what the product does." },
      { title: "List Your Questions", detail: "Note anything your review needs that is not covered on the published pages." },
      { title: "Ask In Writing", detail: "Email contact@themagictracker.com and we will reply with written answers or documents where they exist." }
    ],
    benefits: ["A single route into security information", "Clear separation between what is published and what is on request", "Written answers you can file with your review"],
    faqs: [
      { q: "Where Do I Start A Security Review?", a: "Begin with the Security page, then use the links here for data ownership, access and audit detail. Send remaining questions to contact@themagictracker.com." },
      { q: "Do You Publish Certifications?", a: "Only what is true and documented. See the Certifications page for how we handle this." },
      { q: "Can I Get Documents For My Own Records?", a: "Yes, where a formal document exists we provide it in writing on request." }
    ],
    related: ["/security", "/trust-centre/compliance", "/trust-centre/certifications", "/legal-centre/organization-data-isolation-policy", "/security/full-audit-trail-and-accountability", "/privacy-policy"]
  },
  {
    slug: "/trust-centre/compliance",
    title: "Compliance",
    category: "Trust & Security Centre",
    parent: "/trust-centre",
    audience: "Compliance officers and auditors who need to know how the product supports their own obligations.",
    purpose: "Explain how The Magic Tracker supports customers' compliance work without claiming formal attestations.",
    lead: "Compliance is mostly your organization's responsibility, and the software should help you evidence it. This page describes the features that support that work.",
    problem: ["Records Scattered Across Systems", "Auditors ask who held an asset, when it was serviced and who approved a change. If that history lives in spreadsheets, answering takes days."],
    solution: ["Records That Support Your Evidence", "The Magic Tracker keeps an activity log of every change, scheduled reports and CSV or Excel export. These help you produce the records your own policies and regulators ask for."],
    capabilities: [
      { title: "Change History", detail: "The activity log records every change to assets, allocations and settings." },
      { title: "Scheduled Reports", detail: "Reports can be generated on a schedule as PDF or Excel for regular review." },
      { title: "Data Export", detail: "Records can be exported to CSV or Excel for your auditors." },
      { title: "Access Control", detail: "Role-based access limits who can view or edit sensitive records." }
    ],
    steps: [
      { title: "Identify Your Obligations", detail: "Decide with your own advisers which rules apply to your assets and records." },
      { title: "Configure Roles And Reports", detail: "Set access by role and schedule the reports your reviews need." },
      { title: "Request Documents", detail: "Ask contact@themagictracker.com for any written material you need for your file." }
    ],
    benefits: ["Faster answers during audits", "Clear accountability for changes", "No overstated claims to explain later"],
    faqs: [
      { q: "Is The Magic Tracker Certified To A Standard?", a: "We do not claim certifications on this site. See the Certifications page for what we can provide in writing." },
      { q: "Does This Page Give Legal Advice?", a: "No. It describes product features only; take advice on your own obligations from a qualified professional." },
      { q: "Where Are Data Terms Covered?", a: "See the Privacy page, the Data Processing Agreement page and the data isolation notice." }
    ],
    related: ["/trust-centre", "/trust-centre/certifications", "/legal-centre/data-processing-agreement", "/security/full-audit-trail-and-accountability", "/privacy-policy", "/terms-of-service"]
  },
  {
    slug: "/trust-centre/certifications",
    title: "Certifications",
    category: "Trust & Security Centre",
    parent: "/trust-centre",
    audience: "Procurement and security teams who ask for third-party certifications.",
    purpose: "State plainly how The Magic Tracker handles questions about certifications and attestations.",
    lead: "We do not list certifications on this site, and we will not imply any we have not been awarded. This page explains what you can ask for instead.",
    problem: ["Badges That Mean Little", "Logos and acronyms on a website are easy to add and hard to verify. Buyers deserve to know what is actually in place."],
    solution: ["Ask, And Get It In Writing", "If you need assurance, email contact@themagictracker.com with your questionnaire. We reply in writing with what exists, and say clearly where something does not."],
    capabilities: [
      { title: "Documented Controls", detail: "The security pages describe the controls the product actually applies." },
      { title: "Questionnaire Support", detail: "Send your security questionnaire and we will answer it in writing." },
      { title: "Verifiable Answers", detail: "Statements can be checked against the product behaviour and settings." },
      { title: "Plain Status", detail: "Where something is not in place, we say so rather than leave it vague." }
    ],
    steps: [
      { title: "Send Your Requirements", detail: "Email contact@themagictracker.com with the certifications or evidence you need." },
      { title: "Receive A Written Reply", detail: "We respond with documents that exist and clear notes on anything that does not." },
      { title: "Decide On Fit", detail: "Use the reply, alongside the product itself, to complete your assessment." }
    ],
    benefits: ["No unverifiable badges", "A written record for your vendor file", "Honest answers early in the process"],
    faqs: [
      { q: "Do You Hold SOC 2 Or ISO 27001?", a: "We make no such claim on this site. Ask contact@themagictracker.com and the reply will be in writing." },
      { q: "Can I Run My Own Assessment?", a: "Yes. Send your questionnaire and we will answer what we can in writing." },
      { q: "Will This Page Change?", a: "If we obtain a formal certification it will be listed here with how to verify it." }
    ],
    related: ["/trust-centre", "/trust-centre/compliance", "/security", "/legal-centre/data-processing-agreement", "/contact", "/faq"]
  },
  {
    slug: "/trust-centre/responsible-disclosure",
    title: "Responsible Disclosure",
    category: "Trust & Security Centre",
    parent: "/trust-centre",
    audience: "Security researchers and customers who think they have found a vulnerability.",
    purpose: "Explain how to report a suspected security issue in The Magic Tracker.",
    lead: "If you believe you have found a security weakness, please tell us before sharing it more widely. This page covers how to report and what to include.",
    problem: ["Unclear Where To Send A Finding", "A researcher who finds a flaw but cannot find a contact may stay silent or publish early. Neither helps customers."],
    solution: ["A Direct Channel For Reports", "Email contact@themagictracker.com with the subject Security report. Our security reporting page has the full guidance."],
    capabilities: [
      { title: "Single Contact", detail: "Reports go to contact@themagictracker.com so they reach the right people." },
      { title: "Useful Detail", detail: "Include affected page, steps to reproduce and what you observed." },
      { title: "Careful Handling", detail: "Reports are treated as confidential while they are assessed." },
      { title: "Customer Data Respected", detail: "Please avoid accessing data that is not yours while testing." }
    ],
    steps: [
      { title: "Stop And Note", detail: "Record what you found and how to reproduce it, without viewing other customers' data." },
      { title: "Send The Report", detail: "Email contact@themagictracker.com with the details and your preferred contact route." },
      { title: "Allow Time To Fix", detail: "Please hold off on public disclosure until we confirm the issue is addressed." }
    ],
    benefits: ["Issues reach us quickly", "Clear expectations for researchers", "Better protection for customer data"],
    faqs: [
      { q: "Is There A Bounty?", a: "We do not publish a bounty programme. Reports are still welcome." },
      { q: "How Fast Will I Hear Back?", a: "We do not promise a fixed response time, but every report is read and acknowledged." },
      { q: "Where Is The Detailed Policy?", a: "See the security reporting page under Legal." }
    ],
    related: ["/legal-centre/security-and-vulnerability-reporting", "/security", "/trust-centre", "/contact", "/legal-centre/organization-data-isolation-policy", "/support/support-categories-and-ticketing"]
  },
  {
    slug: "/feedback",
    title: "Feedback",
    category: "Feedback & Complaints",
    parent: "/feedback",
    audience: "Customers and visitors who want to suggest an improvement or comment on their experience.",
    purpose: "Show how to send feedback about The Magic Tracker and its website.",
    lead: "Feedback shapes what we build and how we explain it. Tell us what works, what is confusing and what is missing.",
    problem: ["Good Ideas Stay In People's Heads", "Users notice small frictions in scanning, reports or labels every day, but rarely know where to mention them."],
    solution: ["Simple Ways To Tell Us", "Send a note to contact@themagictracker.com or raise a support ticket. If something has gone wrong, use the Complaints page instead."],
    capabilities: [
      { title: "Product Suggestions", detail: "Propose a feature or a change to something that already exists." },
      { title: "Website Comments", detail: "Tell us when a page is unclear or a link is broken." },
      { title: "Support Experience", detail: "Let us know how a support conversation went." },
      { title: "Ticket Route", detail: "Use support tickets when you also need a specific answer." }
    ],
    steps: [
      { title: "Describe It", detail: "Say what you were trying to do and what would have helped." },
      { title: "Send It", detail: "Email contact@themagictracker.com or open a ticket from the support pages." },
      { title: "Hear Back", detail: "We read every message and reply where a reply is useful." }
    ],
    benefits: ["Your use case reaches the people building the product", "No account fuss for a simple comment", "A separate route for formal complaints"],
    faqs: [
      { q: "Will My Idea Be Built?", a: "We cannot promise any suggestion will be built, but each one is considered." },
      { q: "Should I Use This For A Fault?", a: "For faults, open a support ticket so it can be investigated." },
      { q: "Where Do Complaints Go?", a: "Use the Complaints page for the process." }
    ],
    related: ["/feedback/complaints", "/support/support-categories-and-ticketing", "/contact", "/faq", "/guides", "/support"]
  },
  {
    slug: "/feedback/complaints",
    title: "Complaints",
    category: "Feedback & Complaints",
    parent: "/feedback",
    audience: "Customers who are unhappy with the service, support or billing and want it looked at properly.",
    purpose: "Explain how to raise a complaint about The Magic Tracker and what to include.",
    lead: "If we have let you down, we want to hear it directly and put it right where we can. This page explains how to raise a complaint.",
    problem: ["Complaints Lost In General Inboxes", "A complaint mixed in with routine questions can sit unanswered, which makes the original problem worse."],
    solution: ["A Clear Route And A Written Record", "Email contact@themagictracker.com with the word Complaint in the subject. Your message is logged and reviewed, and you receive a written response."],
    capabilities: [
      { title: "Written Complaint", detail: "Send details by email so there is a record on both sides." },
      { title: "Review Of The Facts", detail: "We look at the account, tickets and activity relevant to your complaint." },
      { title: "Written Reply", detail: "You get a response explaining what we found and what we will do." },
      { title: "Phone Option", detail: "You can also call 800 1234 1234 or +971 56 360 1234 to raise it." }
    ],
    steps: [
      { title: "Gather The Details", detail: "Note dates, ticket references and what outcome you are hoping for." },
      { title: "Submit It", detail: "Email contact@themagictracker.com with Complaint in the subject line." },
      { title: "Receive A Response", detail: "We reply in writing and explain any action or reason for our position." }
    ],
    benefits: ["A defined route for serious issues", "A written trail for your records", "Separation from everyday support queries"],
    faqs: [
      { q: "How Long Will It Take?", a: "We do not promise a fixed time, but we acknowledge complaints and keep you informed." },
      { q: "Can I Complain About Billing?", a: "Yes. Include the plan and invoice details." },
      { q: "What If I Stay Dissatisfied?", a: "Tell us in your reply and we will review the matter again." }
    ],
    related: ["/feedback", "/support/support-categories-and-ticketing", "/contact", "/terms-of-service", "/support", "/faq"]
  },
  {
    slug: "/speak-up",
    title: "Speak Up",
    category: "Speak Up",
    parent: "/speak-up",
    audience: "Customers, partners and colleagues who have a concern about conduct connected with The Magic Tracker.",
    purpose: "Explain how to raise a concern and which Speak Up page fits your situation.",
    lead: "Speak Up is for concerns about conduct that you feel should be looked at. It explains how to raise one and what happens next.",
    problem: ["Concerns Go Unspoken", "People hesitate to raise issues when they do not know who will read them or whether they will be taken seriously."],
    solution: ["A Stated Channel And Honest Handling", "Use /contact or email contact@themagictracker.com. Reports are handled confidentially, and the pages below cover specific situations."],
    capabilities: [
      { title: "Anonymous Reports", detail: "Read how to submit without giving your name." },
      { title: "Ethics Concerns", detail: "Raise questions about honesty, conflicts of interest or misuse of data." },
      { title: "Workplace Concerns", detail: "Raise issues about conduct towards people." },
      { title: "Whistleblower Reporting", detail: "Understand how serious wrongdoing concerns are received." }
    ],
    steps: [
      { title: "Choose The Right Page", detail: "Pick the page closest to your concern, or start here if unsure." },
      { title: "Describe What Happened", detail: "Give dates, places and facts, not guesses." },
      { title: "Send It In", detail: "Use the contact page or email contact@themagictracker.com." }
    ],
    benefits: ["Confidential handling", "No invented hotlines or promises", "Clear direction on where to start"],
    faqs: [
      { q: "Who Reads My Report?", a: "Reports are limited to those who need to review them and are handled confidentially." },
      { q: "Is There A Hotline?", a: "No dedicated hotline is published. Use /contact or contact@themagictracker.com." },
      { q: "Does This Give Me Legal Protection?", a: "This page makes no legal claim. If you need advice, speak to a qualified professional." }
    ],
    related: ["/speak-up/anonymous-report", "/speak-up/ethics-concerns", "/speak-up/workplace-concerns", "/speak-up/whistleblower-reporting", "/contact", "/feedback/complaints"]
  },
  {
    slug: "/speak-up/anonymous-report",
    title: "Anonymous Report",
    category: "Speak Up",
    parent: "/speak-up",
    audience: "People who want to raise a concern without being identified.",
    purpose: "Describe how an anonymous concern can be raised and what limits to expect.",
    lead: "You may prefer not to give your name. This page explains how to raise a concern and what to expect when you do.",
    problem: ["Fear Of Being Identified", "Worry about consequences stops people from reporting. At the same time, anonymous reports can be hard to follow up."],
    solution: ["A Route That Respects Your Choice", "Contact us through /contact or contact@themagictracker.com and say you wish to remain anonymous. Details of the anonymous submission method are confirmed when the channel is opened."],
    capabilities: [
      { title: "Say It Up Front", detail: "State at the start that you do not want your name used." },
      { title: "Use A Neutral Address", detail: "Consider writing from an address that does not identify you." },
      { title: "Provide The Facts", detail: "Specific detail lets us act even when we cannot ask questions." },
      { title: "Optional Follow-Up", detail: "You may leave a way to reach you if you choose." }
    ],
    steps: [
      { title: "Prepare The Facts", detail: "Write down what, when, where and who was involved." },
      { title: "Open The Channel", detail: "Contact contact@themagictracker.com and state you wish to stay anonymous." },
      { title: "Confirm The Method", detail: "We confirm how anonymous submission will work for your case." }
    ],
    benefits: ["You control whether you are named", "Concerns can still be reviewed", "No promises we cannot keep"],
    faqs: [
      { q: "Can You Guarantee Anonymity?", a: "We will protect your identity where we can, but email and similar channels carry limits, so we do not guarantee it." },
      { q: "Will You Reply?", a: "Only if you give a way to reach you." },
      { q: "What If Details Are Thin?", a: "We may be unable to act, so include as much factual detail as you can." }
    ],
    related: ["/speak-up", "/speak-up/whistleblower-reporting", "/speak-up/ethics-concerns", "/contact", "/privacy-policy", "/legal-centre/security-and-vulnerability-reporting"]
  },
  {
    slug: "/speak-up/ethics-concerns",
    title: "Ethics Concerns",
    category: "Speak Up",
    parent: "/speak-up",
    audience: "Anyone who believes The Magic Tracker or someone acting for it has behaved dishonestly or improperly.",
    purpose: "Explain how to raise an ethics concern and what to include.",
    lead: "Ethics concerns cover honesty, conflicts of interest, misleading claims and misuse of customer data. This page explains how to raise one.",
    problem: ["Hard To Know What Counts", "People are unsure whether something is worth raising, so a small concern grows unnoticed."],
    solution: ["Raise It, And We Will Look At It", "Email contact@themagictracker.com or use /contact. You do not need to be certain; describe what you saw."],
    capabilities: [
      { title: "Honesty In Claims", detail: "Tell us if any statement about the product seems inaccurate." },
      { title: "Data Handling", detail: "Raise concerns about how customer data may have been used or accessed." },
      { title: "Conflicts Of Interest", detail: "Report situations where a personal interest could affect a decision." },
      { title: "AI Use", detail: "Tell us if AI suggestions appear to be used without user review." }
    ],
    steps: [
      { title: "Note The Facts", detail: "Record what happened, when and who was involved." },
      { title: "Send Your Concern", detail: "Email contact@themagictracker.com with Ethics in the subject." },
      { title: "Review And Reply", detail: "We review the matter confidentially and respond where we can." }
    ],
    benefits: ["A route for concerns of principle", "Confidential review", "Links to our existing disclosures"],
    faqs: [
      { q: "Do I Need Proof?", a: "No, but specifics help. Share what you know and how you came to know it." },
      { q: "Can I Stay Anonymous?", a: "Yes, see the Anonymous Report page for what to expect." },
      { q: "Is This The Same As A Complaint?", a: "Complaints concern service you received; ethics concerns are about conduct." }
    ],
    related: ["/speak-up", "/speak-up/anonymous-report", "/legal-centre/ai-assisted-features-disclosure", "/privacy-policy", "/contact", "/feedback/complaints"]
  },
  {
    slug: "/speak-up/workplace-concerns",
    title: "Workplace Concerns",
    category: "Speak Up",
    parent: "/speak-up",
    audience: "People who have experienced or witnessed unacceptable conduct involving The Magic Tracker staff or partners.",
    purpose: "Explain how to raise a concern about workplace conduct.",
    lead: "Everyone should be treated with respect in their dealings with us. If you have seen conduct that fell short, you can raise it here.",
    problem: ["Conduct Issues Are Hard To Raise", "Concerns about how someone was treated are personal, and people worry about the effect of speaking up."],
    solution: ["A Confidential First Step", "Email contact@themagictracker.com or use /contact and describe what happened. We handle reports confidentially and share details only with those who need them."],
    capabilities: [
      { title: "Respectful Treatment", detail: "Raise concerns about harassment, bullying or discrimination." },
      { title: "Safety", detail: "Tell us about conditions that put someone at risk." },
      { title: "Third Parties", detail: "Concerns involving partners or contractors are also welcome." },
      { title: "Confidential Record", detail: "Your report is held with limited access." }
    ],
    steps: [
      { title: "Write Down What Happened", detail: "Include dates, places and who was present." },
      { title: "Contact Us", detail: "Email contact@themagictracker.com and say the matter concerns workplace conduct." },
      { title: "Agree Next Steps", detail: "We discuss how the concern can be reviewed and what you would like to happen." }
    ],
    benefits: ["A private route for personal matters", "Limited sharing of your details", "Respectful, factual review"],
    faqs: [
      { q: "Who Handles These Reports?", a: "A limited number of people who need to review them." },
      { q: "Can I Report For Someone Else?", a: "Yes, though the person affected may need to be contacted to progress it." },
      { q: "Does This Replace Legal Routes?", a: "No. You may also seek independent advice or contact relevant authorities." }
    ],
    related: ["/speak-up", "/speak-up/anonymous-report", "/speak-up/ethics-concerns", "/contact", "/contact/offices-and-locations", "/feedback/complaints"]
  },
  {
    slug: "/speak-up/whistleblower-reporting",
    title: "Whistleblower Reporting",
    category: "Speak Up",
    parent: "/speak-up",
    audience: "People who know of serious wrongdoing and want to report it.",
    purpose: "Explain how serious concerns can be reported and handled, without claiming legal protections.",
    lead: "Serious wrongdoing, such as fraud, serious breaches of customer data or deliberate concealment, should be raised. This page explains how to do so.",
    problem: ["Serious Concerns Need A Clear Path", "People who know of serious wrongdoing often do not know who to tell, and delay can make matters worse."],
    solution: ["A Direct And Confidential Channel", "Email contact@themagictracker.com or use /contact and state the matter is serious. We handle reports confidentially. We do not claim any particular legal protection; take independent advice if you need it."],
    capabilities: [
      { title: "Serious Matters", detail: "Fraud, data misuse, concealment of incidents and similar concerns." },
      { title: "Confidential Handling", detail: "Reports are limited to those who need to review them." },
      { title: "Anonymous Option", detail: "You may report without your name; see the Anonymous Report page." },
      { title: "Evidence Welcome", detail: "Attach or describe documents that support your concern." }
    ],
    steps: [
      { title: "Collect The Facts", detail: "Note what you know and what you can show, separate from what you suspect." },
      { title: "Send The Report", detail: "Contact contact@themagictracker.com stating this is a whistleblower report." },
      { title: "Confirm The Channel", detail: "We confirm how to continue securely, including any anonymous option." }
    ],
    benefits: ["Clear route for serious issues", "Confidential by design", "No overstated legal claims"],
    faqs: [
      { q: "Am I Legally Protected?", a: "This page does not claim any legal protection. Seek independent advice about your position." },
      { q: "Is There A Hotline?", a: "No hotline is published. Use /contact or contact@themagictracker.com." },
      { q: "Can I Report To A Regulator Instead?", a: "Yes, you are free to contact any appropriate authority." }
    ],
    related: ["/speak-up", "/speak-up/anonymous-report", "/speak-up/ethics-concerns", "/contact", "/trust-centre/responsible-disclosure", "/privacy-policy"]
  },
  {
    slug: "/support",
    title: "Support",
    category: "Support Centre",
    parent: "/support",
    audience: "Customers and trial users who need help with The Magic Tracker.",
    purpose: "Direct people to the right help for installing, scanning and using The Magic Tracker.",
    lead: "Most questions are answered by a guide or an install page. When they are not, you can reach the team by ticket, email or phone.",
    problem: ["Help Is Hard To Find Mid-Task", "Someone standing by an asset with a QR label does not want to search through pages to learn why a scan failed."],
    solution: ["Help Grouped By What You Are Doing", "Support pages cover Android install, browser scanning, tickets and the FAQ. For anything else, contact contact@themagictracker.com or call 800 1234 1234."],
    capabilities: [
      { title: "Support Tickets", detail: "Raise a ticket so the problem is tracked until it is closed." },
      { title: "Android Install", detail: "Step-by-step help for installing the app." },
      { title: "Browser Scanning", detail: "Guidance for scanning QR labels in a browser." },
      { title: "FAQ And Guides", detail: "Short answers and longer how-tos on common tasks." }
    ],
    steps: [
      { title: "Check The Guides", detail: "Look in the help centre or FAQ for your question." },
      { title: "Raise A Ticket", detail: "If it is not covered, open a ticket with what you tried." },
      { title: "Call Or Email", detail: "Use 800 1234 1234, +971 56 360 1234 or contact@themagictracker.com." }
    ],
    benefits: ["Self-service for quick answers", "Tracked tickets for harder problems", "Several ways to reach us"],
    faqs: [
      { q: "How Do I Contact Support?", a: "Email contact@themagictracker.com, call 800 1234 1234 or +971 56 360 1234, or open a ticket." },
      { q: "Is Support Included In The Free Plan?", a: "Guides and the FAQ are open to all. Ask us about support options for each plan." },
      { q: "Can I Request A Feature Here?", a: "Yes, use the Feedback page." }
    ],
    related: ["/support/help-centre", "/support/support-categories-and-ticketing", "/support/android-app-installation-help", "/support/browser-qr-scanning-compatibility", "/faq", "/contact"]
  },
  {
    slug: "/support/help-centre",
    title: "Help Centre",
    category: "Support Centre",
    parent: "/support",
    audience: "New and existing users looking for step-by-step help.",
    purpose: "Collect the guides and short answers that help people use The Magic Tracker.",
    lead: "The Help Centre brings together setup guides, scanning help and answers to common questions. It is the quickest route when you know what you want to do.",
    problem: ["Questions Repeat", "New teams ask the same things about labels, imports, allocations and reports, and each answer costs someone time."],
    solution: ["Answers You Can Read Once", "Guides explain tasks such as registering assets, printing QR labels and scheduling reports. If a topic is missing, tell us through a ticket."],
    capabilities: [
      { title: "Getting Started", detail: "Set up your asset register and invite colleagues." },
      { title: "Scanning Help", detail: "Use QR labels from a browser or the Android app." },
      { title: "Reports And Exports", detail: "Schedule PDF or Excel reports and export CSV." },
      { title: "Account And Access", detail: "Understand roles and what each can do." }
    ],
    steps: [
      { title: "Pick A Topic", detail: "Open the guide closest to your task." },
      { title: "Follow The Steps", detail: "Work through the guide in the product alongside it." },
      { title: "Ask If Stuck", detail: "Open a support ticket if the guide does not solve it." }
    ],
    benefits: ["Faster onboarding", "Fewer repeated questions", "A clear fallback to a person"],
    faqs: [
      { q: "Is There A Guide For Android?", a: "Yes, see the Android install page." },
      { q: "Can I Suggest A Missing Guide?", a: "Yes, send it through the Feedback page." },
      { q: "Where Are Quick Answers?", a: "In the FAQ." }
    ],
    related: ["/guides", "/faq", "/support/support-categories-and-ticketing", "/support/android-app-installation-help", "/support/browser-qr-scanning-compatibility", "/get-the-android-field-app"]
  },
  {
    slug: "/contact/contact-sales",
    title: "Contact Sales",
    category: "Support, Contact & Legal Pages",
    parent: "/contact",
    audience: "Buyers comparing Beginner, Pro and Premium or planning a rollout.",
    purpose: "Help prospective customers talk to the team about plans and rollout.",
    lead: "Talk to us if you are choosing a plan, planning a larger rollout or need your questions answered before you commit.",
    problem: ["Choosing A Plan With Partial Information", "A plan can look right on a pricing grid and still miss something your team depends on, such as procurement or API use."],
    solution: ["A Conversation About Your Actual Needs", "Email contact@themagictracker.com or call 800 1234 1234. Tell us how many assets you manage and what you need to report on."],
    capabilities: [
      { title: "Plan Fit", detail: "Compare Beginner, Pro and Premium against your needs." },
      { title: "Rollout Planning", detail: "Discuss importing assets, labelling and training." },
      { title: "Integration Questions", detail: "Ask about the REST API, SMTP and exports." },
      { title: "Security Review", detail: "Ask for written answers to your security questions." }
    ],
    steps: [
      { title: "Share Your Situation", detail: "Describe your assets, sites and team size." },
      { title: "Talk It Through", detail: "We discuss which plan and setup suit you." },
      { title: "Start When Ready", detail: "Begin on the free Beginner plan or the plan you choose." }
    ],
    benefits: ["Advice based on your use", "Written answers for approvals", "No pressure to upgrade early"],
    faqs: [
      { q: "Can I Try Before Buying?", a: "The Beginner plan is free, so you can start there." },
      { q: "Can You Help With Imports?", a: "Ask us; CSV and Excel are the usual routes." },
      { q: "What Phone Numbers Can I Use?", a: "800 1234 1234 (toll-free) or +971 56 360 1234." }
    ],
    related: ["/contact", "/contact/partnership-enquiries", "/security", "/trust-centre", "/faq", "/get-the-android-field-app"]
  },
  {
    slug: "/contact/media-enquiries",
    title: "Media Enquiries",
    category: "Support, Contact & Legal Pages",
    parent: "/contact",
    audience: "Journalists, editors and researchers writing about The Magic Tracker or asset tracking.",
    purpose: "Tell media contacts how to reach The Magic Tracker.",
    lead: "If you are writing about The Magic Tracker or asset management, send us your questions. We will reply with accurate, written information.",
    problem: ["Accuracy Under Deadline", "Writers need correct product facts quickly, and guessing from a website risks errors."],
    solution: ["One Contact For Press Questions", "Email contact@themagictracker.com with Media in the subject and include your deadline. Answers are provided in writing."],
    capabilities: [
      { title: "Product Facts", detail: "Check what the product does and which plans exist." },
      { title: "Written Answers", detail: "Quotes and facts are supplied in writing for accuracy." },
      { title: "Contact Details", detail: "Our Dubai office address is on the locations page." },
      { title: "Context On Security", detail: "See the Trust Centre for what is and is not claimed." }
    ],
    steps: [
      { title: "Send Your Enquiry", detail: "Email contact@themagictracker.com with your outlet, topic and deadline." },
      { title: "We Confirm", detail: "We tell you what we can provide." },
      { title: "Review Before Use", detail: "Check any quote with us if you want it confirmed." }
    ],
    benefits: ["A single, clear route", "Facts you can verify", "Straightforward, plain replies"],
    faqs: [
      { q: "Do You Provide Images?", a: "Ask in your enquiry and we will say what is available." },
      { q: "Can I Speak To Someone By Phone?", a: "You can call +971 56 360 1234 and mention you are from the media." },
      { q: "Can You Share Customer Names?", a: "Not without that customer's agreement." }
    ],
    related: ["/contact", "/contact/offices-and-locations", "/trust-centre", "/security", "/contact/partnership-enquiries", "/legal-centre/legal-notices"]
  },
  {
    slug: "/contact/partnership-enquiries",
    title: "Partnership Enquiries",
    category: "Support, Contact & Legal Pages",
    parent: "/contact",
    audience: "Resellers, integrators and service firms interested in working with The Magic Tracker.",
    purpose: "Explain how to start a partnership conversation.",
    lead: "If your business supports asset-heavy organizations, we are open to talking. Tell us what you do and how we could work together.",
    problem: ["Partners Need Technical Clarity", "An integrator will not commit without knowing what the product can connect to and how data is kept separate."],
    solution: ["Start With A Short Brief", "Email contact@themagictracker.com with Partnership in the subject. Our REST API and organization-isolated data model are a good starting point for technical questions."],
    capabilities: [
      { title: "API Access", detail: "A REST API supports connecting other systems." },
      { title: "Data Separation", detail: "Each organization's data is isolated and checked server-side." },
      { title: "Exports", detail: "CSV and Excel exports help with migration and reporting." },
      { title: "Email Options", detail: "Gmail or custom SMTP can be used for outgoing mail." }
    ],
    steps: [
      { title: "Introduce Your Business", detail: "Say who you serve and what you would like to do." },
      { title: "Discuss Fit", detail: "We talk through technical and commercial questions." },
      { title: "Agree In Writing", detail: "Any arrangement is documented in a written agreement." }
    ],
    benefits: ["Clear technical starting points", "Honest assessment of fit", "Written terms"],
    faqs: [
      { q: "Do You Have A Partner Programme?", a: "No programme is published here. Ask and we will say what is possible." },
      { q: "Is There An API?", a: "Yes, a REST API is available." },
      { q: "Who Do I Contact?", a: "contact@themagictracker.com or +971 56 360 1234." }
    ],
    related: ["/contact", "/contact/contact-sales", "/security/your-data-and-exportability", "/legal-centre/organization-data-isolation-policy", "/legal-centre/data-processing-agreement", "/trust-centre"]
  },
  {
    slug: "/contact/offices-and-locations",
    title: "Offices & Locations",
    category: "Support, Contact & Legal Pages",
    parent: "/contact",
    audience: "Visitors, couriers and customers who need our address and contact numbers.",
    purpose: "Give the company office address and ways to reach the team.",
    lead: "Our office is in Dubai. Please contact us before visiting so we can make sure someone is available.",
    problem: ["Turning Up Unannounced", "Office buildings often have access rules, and a visit without notice may not reach the right person."],
    solution: ["Contact First, Then Visit", "Email contact@themagictracker.com or call before travelling. Most support is delivered remotely."],
    capabilities: [
      { title: "Office Address", detail: "Floor 141, Burj Khalifa, Downtown, Dubai, UAE." },
      { title: "Toll-Free Line", detail: "Call 800 1234 1234." },
      { title: "Direct Line", detail: "Call +971 56 360 1234." },
      { title: "Email", detail: "Write to contact@themagictracker.com." }
    ],
    steps: [
      { title: "Get In Touch", detail: "Email or call to say why you would like to visit." },
      { title: "Confirm A Time", detail: "We confirm whether and when someone can meet you." },
      { title: "Plan Your Arrival", detail: "Allow time for building access." }
    ],
    benefits: ["Right person available", "No wasted trip", "Remote help if a visit is unnecessary"],
    faqs: [
      { q: "Can I Drop In?", a: "Please contact us first so we can arrange it." },
      { q: "Do You Support Customers Remotely?", a: "Yes, by ticket, email and phone." },
      { q: "Is This The Registered Address?", a: "This is our office address. Legal notices are covered on the Legal Notices page." }
    ],
    related: ["/contact", "/contact/contact-sales", "/contact/media-enquiries", "/legal-centre/legal-notices", "/support", "/support/support-categories-and-ticketing"]
  },
  {
    slug: "/legal-centre",
    title: "Legal Centre",
    category: "Legal Centre",
    parent: "/legal-centre",
    audience: "Customers, legal and procurement staff reviewing terms and notices.",
    purpose: "List the legal and policy pages for The Magic Tracker in one place.",
    lead: "The Legal Centre collects the terms, notices and policies that apply to using The Magic Tracker. It does not give legal advice.",
    problem: ["Documents Are Hard To Find", "Legal reviewers need to read terms, privacy, cookies and security notices together, not hunt for them."],
    solution: ["One Index Of Legal Pages", "Find the terms, privacy policy, cookie notice, data isolation, AI disclosure and security reporting pages from here. Formal documents are provided in writing on request."],
    capabilities: [
      { title: "Terms And Privacy", detail: "The terms of use and privacy policy for the service." },
      { title: "Cookie Notice", detail: "Explains the one strictly necessary cookie, mt_files." },
      { title: "Data And AI Notices", detail: "How data is isolated and how AI suggestions work." },
      { title: "Supporting Pages", detail: "Accessibility, notices, disclaimer, licences and DPA." }
    ],
    steps: [
      { title: "Find The Page", detail: "Choose the document that matches your question." },
      { title: "Read It In Full", detail: "Each page states what it covers." },
      { title: "Request Anything Formal", detail: "Email contact@themagictracker.com for signed or formal documents." }
    ],
    benefits: ["One index for reviewers", "Plain descriptions", "Written documents on request"],
    faqs: [
      { q: "Is This Legal Advice?", a: "No. These pages describe our terms and practices only." },
      { q: "Where Is The Privacy Policy?", a: "At /privacy-policy." },
      { q: "Who Do I Ask About A Clause?", a: "Email contact@themagictracker.com." }
    ],
    related: ["/privacy-policy", "/terms-of-service", "/cookie-and-storage-policy", "/legal-centre/organization-data-isolation-policy", "/legal-centre/ai-assisted-features-disclosure", "/legal-centre/security-and-vulnerability-reporting"]
  },
  {
    slug: "/legal-centre/accessibility",
    title: "Accessibility",
    category: "Legal Centre",
    parent: "/legal-centre",
    audience: "Users who rely on assistive technology and procurement teams reviewing accessibility.",
    purpose: "State our approach to accessibility without claiming a conformance level.",
    lead: "We want the website and product to be usable by as many people as possible. We do not claim a formal conformance level, and this page says what you can do if something is hard to use.",
    problem: ["Barriers Are Not Always Visible", "A page can look fine and still be hard to use with a keyboard, a screen reader or on a small screen."],
    solution: ["Tell Us, And We Will Look", "If you meet a barrier, email contact@themagictracker.com with the page and what happened. We will review it and reply."],
    capabilities: [
      { title: "Browser Access", detail: "The product works in a browser, so your own assistive tools can be used." },
      { title: "Alternative Formats", detail: "Ask for information in another format and we will try to help." },
      { title: "Reporting Barriers", detail: "Describe the page, device and technology you used." },
      { title: "Multiple Contact Routes", detail: "Use email or phone, whichever suits you." }
    ],
    steps: [
      { title: "Note The Problem", detail: "Record the page, device, browser and assistive tool." },
      { title: "Send It To Us", detail: "Email contact@themagictracker.com or call 800 1234 1234." },
      { title: "Receive A Reply", detail: "We explain what we can fix or offer as an alternative." }
    ],
    benefits: ["A direct way to report barriers", "Alternatives where possible", "Honest statement of status"],
    faqs: [
      { q: "Do You Meet WCAG?", a: "We do not claim a conformance level. Ask us for written detail on specific questions." },
      { q: "Can I Get A Document In Another Format?", a: "Ask and we will try to supply one." },
      { q: "Is The App Accessible?", a: "Please report any barrier you meet in the app or browser." }
    ],
    related: ["/legal-centre", "/support", "/contact", "/feedback", "/support/browser-qr-scanning-compatibility", "/support/android-app-installation-help"]
  },
  {
    slug: "/legal-centre/legal-notices",
    title: "Legal Notices",
    category: "Legal Centre",
    parent: "/legal-centre",
    audience: "Anyone who needs to send or find formal notices relating to The Magic Tracker.",
    purpose: "Explain how to send a formal notice and where to find the relevant terms.",
    lead: "Formal notices should be sent in writing so there is a clear record. This page explains where to send them and where related terms sit.",
    problem: ["Notices Sent To The Wrong Place", "A termination, data request or legal letter sent to a general inbox may be missed."],
    solution: ["Write To Us Clearly", "Email contact@themagictracker.com with Legal notice in the subject, or write to our Dubai office. Your Terms of Use describe how notices are treated."],
    capabilities: [
      { title: "Email Notices", detail: "Send to contact@themagictracker.com with a clear subject." },
      { title: "Postal Contact", detail: "Floor 141, Burj Khalifa, Downtown, Dubai, UAE." },
      { title: "Reference Terms", detail: "See the Terms of Use for how notices apply." },
      { title: "Privacy Requests", detail: "See the Privacy page for data-related requests." }
    ],
    steps: [
      { title: "Prepare The Notice", detail: "State who you are, the account and what you require." },
      { title: "Send It", detail: "Use email or post, and keep a copy." },
      { title: "Await Acknowledgement", detail: "We acknowledge receipt in writing." }
    ],
    benefits: ["A clear route", "Written record", "Pointers to the governing terms"],
    faqs: [
      { q: "Does This Page Set Out Legal Terms?", a: "No. The Terms of Use are the governing document." },
      { q: "Where Do I Send Privacy Requests?", a: "As described on the Privacy page, using contact@themagictracker.com." },
      { q: "Is There A Legal Entity Name Here?", a: "Refer to the Terms of Use or ask us in writing." }
    ],
    related: ["/legal-centre", "/terms-of-service", "/privacy-policy", "/contact", "/contact/offices-and-locations", "/legal-centre/disclaimer"]
  },
  {
    slug: "/legal-centre/disclaimer",
    title: "Disclaimer",
    category: "Legal Centre",
    parent: "/legal-centre",
    audience: "Visitors reading website content and users relying on guidance in the product.",
    purpose: "Explain the general limits of the information on the website.",
    lead: "The information on this website is general and is provided to help you understand the product. It is not professional advice.",
    problem: ["General Content Mistaken For Advice", "Pages on maintenance, depreciation or compliance can be read as instructions for your specific case."],
    solution: ["Use It As A Guide, Not A Substitute", "Check anything that matters with a qualified professional. Your contract is set out in the Terms of Use."],
    capabilities: [
      { title: "General Information", detail: "Content describes features and common practice." },
      { title: "Not Advice", detail: "Nothing here is legal, financial, tax or accounting advice." },
      { title: "AI Suggestions", detail: "AI invoice suggestions are reviewed by users before saving." },
      { title: "Updates", detail: "Content may change as the product changes." }
    ],
    steps: [
      { title: "Read For Understanding", detail: "Use the site to learn what the product does." },
      { title: "Check What Matters", detail: "Confirm important decisions with an adviser." },
      { title: "Ask Us If Unsure", detail: "Email contact@themagictracker.com about product behaviour." }
    ],
    benefits: ["Clear limits on website content", "Consistent with the terms", "Prompts to verify important decisions"],
    faqs: [
      { q: "Does This Replace The Terms Of Use?", a: "No. The Terms of Use govern your use of the service." },
      { q: "Is Depreciation Guidance Advice?", a: "No. Check accounting treatment with your own adviser." },
      { q: "Who Can Clarify Product Behaviour?", a: "Support at contact@themagictracker.com." }
    ],
    related: ["/legal-centre", "/terms-of-service", "/legal-centre/legal-notices", "/legal-centre/ai-assisted-features-disclosure", "/privacy-policy", "/faq"]
  },
  {
    slug: "/legal-centre/software-licences",
    title: "Software Licences",
    category: "Legal Centre",
    parent: "/legal-centre",
    audience: "Legal and engineering teams who want to know about third-party software used in the product.",
    purpose: "Explain how to obtain information on software licences used by The Magic Tracker.",
    lead: "Like most software, The Magic Tracker relies on third-party components. We do not publish a licence list on this page, but you can request information in writing.",
    problem: ["Licence Questions Arise At Review", "Customers with software policies may need to know about third-party components before approving a tool."],
    solution: ["Ask And Receive It In Writing", "Email contact@themagictracker.com with the details you need. Use of the service is governed by the Terms of Use."],
    capabilities: [
      { title: "Written Requests", detail: "Ask for licence information relevant to your review." },
      { title: "Terms Of Use", detail: "These set out your rights to use the service." },
      { title: "Clear Answers", detail: "We say plainly what we can provide." },
      { title: "Direct Contact", detail: "Reach us at contact@themagictracker.com or +971 56 360 1234." }
    ],
    steps: [
      { title: "Define Your Need", detail: "Say whether you need a list, specific components or a statement." },
      { title: "Email The Request", detail: "Send it to contact@themagictracker.com." },
      { title: "Receive A Written Reply", detail: "We respond with what is available." }
    ],
    benefits: ["No unsupported claims", "A route to formal information", "Records for your own review"],
    faqs: [
      { q: "Is The Product Open Source?", a: "We make no such claim on this page. Ask in writing for details." },
      { q: "Can I Get A Component List?", a: "Request it at contact@themagictracker.com." },
      { q: "Which Terms Apply To Me?", a: "The Terms of Use." }
    ],
    related: ["/legal-centre", "/terms-of-service", "/legal-centre/legal-notices", "/legal-centre/data-processing-agreement", "/trust-centre/certifications", "/contact"]
  },
  {
    slug: "/legal-centre/data-processing-agreement",
    title: "Data Processing Agreement",
    category: "Legal Centre",
    parent: "/legal-centre",
    audience: "Data protection, legal and procurement teams who need a written data processing agreement.",
    purpose: "Explain what a data processing agreement covers and how to request one.",
    lead: "Some customers need a written agreement on how their data is processed. We do not publish agreement terms on this page; we provide them in writing on request.",
    problem: ["Data Processing Needs A Document", "Policies often require a signed agreement before a supplier handles organizational data."],
    solution: ["Request It From Us", "Email contact@themagictracker.com. Topics a DPA covers include scope, security measures, data location, sub-processors and what happens on termination."],
    capabilities: [
      { title: "Data Isolation", detail: "Organization data is separated and checked server-side on every request." },
      { title: "Security Measures", detail: "one-way password hashing, HTTPS and role-based access." },
      { title: "Audit Trail", detail: "The activity log records every change." },
      { title: "Data Return", detail: "CSV and Excel export let you take your records with you." }
    ],
    steps: [
      { title: "Tell Us Your Needs", detail: "Email contact@themagictracker.com with your organization and requirements." },
      { title: "Receive A Draft", detail: "We provide an agreement in writing for your review." },
      { title: "Agree Terms", detail: "Discuss any points with your legal team before signing." }
    ],
    benefits: ["A written basis for processing", "Clear description of controls", "Review by your own advisers"],
    faqs: [
      { q: "Is A DPA Available Now?", a: "Request it in writing at contact@themagictracker.com and we will tell you what we can provide." },
      { q: "Does This Page Give Legal Advice?", a: "No. Please take advice from your own counsel." },
      { q: "Where Is The Privacy Information?", a: "At /privacy-policy and /legal-centre/organization-data-isolation-policy." }
    ],
    related: ["/privacy-policy", "/legal-centre/organization-data-isolation-policy", "/security/your-data-and-exportability", "/trust-centre/compliance", "/legal-centre", "/contact"]
  }
];
