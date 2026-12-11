import type { ExtPage } from "../extended-types";

export const GROUP_A: ExtPage[] = [
  {
    slug: "/about/our-story",
    title: "Our Story",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Prospective customers and partners who want to know where The Magic Tracker comes from.",
    purpose: "Explain the idea behind The Magic Tracker and how it grew from a simple wish to track assets better than a spreadsheet can.",
    lead: "The Magic Tracker began with a plain observation: most organizations keep their assets in spreadsheets, and spreadsheets stop being reliable as soon as more than one person edits them. We built a product around that gap.",
    problem: ["Spreadsheets Were Never Meant To Be An Asset System", "Asset lists start tidy and drift. Rows go stale, owners change, repairs are recorded somewhere else, and nobody is sure which copy of the file is current. Finding out where an item is, or when it was last serviced, becomes a small investigation."],
    solution: ["One Register That Stays Current", "The Magic Tracker puts assets, labels, allocations, repairs, audits and reports in one place with a history behind every record. The aim has stayed the same since the idea began: every asset your organization owns, in one place."],
    capabilities: [
      { title: "Asset Register", detail: "A single searchable list replaces the scattered files teams used to maintain." },
      { title: "QR Labels And Scanning", detail: "Physical items connect to their records through labels read by a browser or the Android app." },
      { title: "Maintenance And Audits", detail: "Repairs, preventive maintenance and audits sit beside the asset instead of in separate tools." },
      { title: "Open Data", detail: "CSV and Excel import and export, plus a REST API, keep your information portable." }
    ],
    steps: [
      { title: "Start From The Problem", detail: "Every feature began with a concrete asset-tracking task that spreadsheets handled badly." },
      { title: "Build For Real Workflows", detail: "Allocation, repair, audit and procurement follow the way teams actually handle equipment." },
      { title: "Keep Improving In The Open", detail: "Plans, features and guides are published on the site so you can see what the product does today." }
    ],
    benefits: ["A product shaped by everyday asset problems", "Records you can export whenever you need them", "A clear path from spreadsheet to managed register"],
    faqs: [
      { q: "Can I Read A Timeline Of The Company Here?", a: "Not at the moment. We prefer to publish dated milestones only when they are verified, so this page describes the idea rather than a history of dates." },
      { q: "Is The Magic Tracker Built Only For Large Organizations?", a: "No. The Beginner plan is free, so a small team can start with a basic register and move up to Pro or Premium later." },
      { q: "How Can I Ask The Team About The Product Background?", a: "Write to contact@themagictracker.com or use the contact page and we will answer directly." }
    ],
    related: ["/about", "/about/mission-and-vision", "/platform", "/platform/asset-register", "/contact"]
  },
  {
    slug: "/about/mission-and-vision",
    title: "Mission & Vision",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Buyers and partners who want to understand what The Magic Tracker is working toward.",
    purpose: "State the mission and vision behind The Magic Tracker in plain terms.",
    lead: "Our mission is to make it simple for any organization to know what it owns, where it is and what condition it is in. Our vision is a working world where nobody loses time or money to an asset they cannot find.",
    problem: ["Unknown Assets Cost Real Money", "When equipment is missing, unmaintained or double-purchased, the cost shows up in budgets and in delays. Most of that waste comes from a lack of reliable records, not a lack of effort."],
    solution: ["Reliable Records As A Default", "We work to make accurate asset data the easy outcome. Labels, scanning, allocation history and scheduled reports mean the record updates as work happens, rather than being rebuilt before each audit."],
    capabilities: [
      { title: "Know What You Own", detail: "A full asset register with categories, locations and status." },
      { title: "Know Where It Is", detail: "Allocations and scans show who holds an item and where it was last seen." },
      { title: "Know Its Condition", detail: "Repairs, preventive maintenance and depreciation describe how an asset is ageing." },
      { title: "Know What To Report", detail: "Scheduled PDF and Excel reports deliver the numbers to the people who need them." }
    ],
    steps: [
      { title: "Capture", detail: "Bring assets into the register by import, entry or scanning." },
      { title: "Maintain", detail: "Keep ownership, maintenance and audit records current through daily use." },
      { title: "Decide", detail: "Use reports to plan repairs, replacements and purchases with evidence." }
    ],
    benefits: ["A clear statement of what we are building", "Features that map directly to the mission", "Plain commitments you can check in the product"],
    faqs: [
      { q: "Where Can I See The Mission Reflected In The Product?", a: "Look at the asset register, audit trail and export tools. They exist so records stay accurate and portable." },
      { q: "Does The Vision Change What The Product Costs?", a: "Pricing is set out on the pricing page. The mission is why a free Beginner plan exists." },
      { q: "Can I Suggest Something That Supports The Mission?", a: "Yes. Send ideas to contact@themagictracker.com and the team will read them." }
    ],
    related: ["/about", "/about/our-values", "/about/our-story", "/features", "/pricing"]
  },
  {
    slug: "/about/our-values",
    title: "Our Values",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Buyers, security reviewers and partners who care how a vendor behaves.",
    purpose: "Set out the principles behind The Magic Tracker and show where each one can be seen in the product.",
    lead: "We try to describe our values through things you can check rather than slogans. Each principle below corresponds to a behaviour in the product.",
    problem: ["Values Are Easy To Claim", "Many vendors list values that cannot be tested. A buyer has little way to tell whether a stated principle changes how the software actually works."],
    solution: ["Principles You Can Verify", "We tie each value to a visible feature: organization-isolated data, an audit trail, freedom to export, and pricing laid out openly. You can test each of these during a trial."],
    capabilities: [
      { title: "Your Data Stays Yours", detail: "Data is isolated per organization so one customer's records are separate from another's." },
      { title: "Accountability", detail: "An audit trail shows who changed a record and when." },
      { title: "No Lock-In", detail: "CSV and Excel export and a REST API let you take your data elsewhere." },
      { title: "Plain Pricing", detail: "Beginner, Pro and Premium plans are described on the pricing pages with a comparison table." }
    ],
    steps: [
      { title: "Read The Principle", detail: "Each value is stated in one short line." },
      { title: "Find It In The Product", detail: "Open the matching feature, such as export or the audit trail." },
      { title: "Test It Yourself", detail: "Use the free Beginner plan to confirm the behaviour first-hand." }
    ],
    benefits: ["Values you can test as well as read", "Clear data ownership and portability", "Fewer surprises at renewal or exit"],
    faqs: [
      { q: "Does Isolated Data Mean Other Customers Cannot See My Assets?", a: "Yes, records are kept separate per organization. See the security page for how access is handled." },
      { q: "Can I Leave And Take My Data With Me?", a: "Yes. You can export to CSV or Excel and use the REST API to retrieve records." },
      { q: "Where Are The Prices?", a: "On the pricing page, with a side-by-side view on the plan comparison page." }
    ],
    related: ["/about", "/security", "/pricing", "/pricing/plan-feature-comparison", "/integrations/rest-api-overview"]
  },
  {
    slug: "/about/leadership",
    title: "Leadership",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Procurement teams and partners who ask who stands behind the product.",
    purpose: "Explain how leadership will be introduced on this site and where to reach the team in the meantime.",
    lead: "This page is reserved for introducing the people who lead The Magic Tracker. We only publish biographies that have been confirmed by the individuals concerned, so none are listed yet.",
    problem: ["Buyers Want To Know Who Is Accountable", "Choosing software for something as widespread as asset tracking means trusting the vendor. Procurement teams reasonably ask who runs the company and who they can speak to."],
    solution: ["Direct Contact Today, Profiles Later", "Until profiles are published, you can reach the team through support or the Dubai office. When leadership profiles are added they will appear here with roles and responsibilities described plainly."],
    capabilities: [
      { title: "Direct Line", detail: "Email contact@themagictracker.com or call 800 1234 1234 to reach the team." },
      { title: "Office Address", detail: "Floor 141, Burj Khalifa, Downtown, Dubai, UAE." },
      { title: "Escalation Route", detail: "Raise a concern through the contact page and ask for it to be passed to management." },
      { title: "Published Roadmap Of Content", detail: "Leadership profiles will be added to this page as they are confirmed." }
    ],
    steps: [
      { title: "Contact The Team", detail: "Tell us what you need to discuss and who you would like to speak to." },
      { title: "We Route Your Request", detail: "Your message goes to the person best placed to answer." },
      { title: "Follow Up", detail: "We reply by email or phone, whichever you prefer." }
    ],
    benefits: ["No unverified claims about people", "A real route to the team now", "Clear expectations for future profiles"],
    faqs: [
      { q: "Why Are There No Names On This Page?", a: "We do not publish names or titles until they are confirmed and approved for publication." },
      { q: "Can I Request A Call With Someone Senior?", a: "Yes. Use the contact page or call +971 56 360 1234 and say who you would like to speak to." },
      { q: "Will This Page Be Updated?", a: "Yes. Profiles will be added here once they are ready." }
    ],
    related: ["/about", "/about/our-team", "/contact", "/about/locations", "/security"]
  },
  {
    slug: "/about/our-team",
    title: "Our Team",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Prospects, candidates and partners curious about who builds and supports the product.",
    purpose: "Describe the kinds of work the team does around The Magic Tracker and how to reach them.",
    lead: "Behind the product is a team that builds the software, supports customers and writes the guides you find on this site. We do not list individual members or headcount here.",
    problem: ["A Faceless Vendor Is Hard To Trust", "When something goes wrong with an asset record, you need to know a person will respond. Anonymous support queues make buyers cautious."],
    solution: ["Describe The Work, Then The Access", "We explain the functions the team covers and give you ways to reach them directly. Support is available by email and by phone."],
    capabilities: [
      { title: "Product Development", detail: "Work on the register, scanning, maintenance, audits and reporting features." },
      { title: "Customer Support", detail: "Help with setup, imports, labels and day-to-day questions through email and phone." },
      { title: "Guides And Documentation", detail: "Written material that explains how to use each part of the platform." },
      { title: "Security And Data Care", detail: "Attention to isolated data, access roles and audit history." }
    ],
    steps: [
      { title: "Tell Us Your Question", detail: "Send it by email, phone or the contact page." },
      { title: "We Assign It", detail: "The right function picks it up, whether support or product." },
      { title: "You Get A Reply", detail: "We respond with an answer or a clear next step." }
    ],
    benefits: ["Clarity on what the team does", "Several ways to reach a person", "No inflated claims about size"],
    faqs: [
      { q: "How Big Is The Team?", a: "We do not publish headcount. What matters for you is that support is reachable and responds." },
      { q: "Are You Hiring?", a: "We have no open roles listed on this site. Questions about working with us can go to contact@themagictracker.com." },
      { q: "Who Will Help Me Set Up?", a: "Our support team can help with imports, labels and first configuration." }
    ],
    related: ["/about", "/about/leadership", "/contact", "/services", "/guides"]
  },
  {
    slug: "/about/locations",
    title: "Locations",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Customers and partners who need the company address or contact details.",
    purpose: "Give the office address and every way to contact The Magic Tracker.",
    lead: "The Magic Tracker's office is in Dubai, United Arab Emirates. The software itself runs in the browser and on Android, so you can use it wherever your assets are.",
    problem: ["Where Is The Vendor, And How Do I Reach Them?", "Procurement and legal teams often need a physical address and working contact details before they sign anything. Finding them should not take a search."],
    solution: ["One Page With The Details", "The address and contact channels are listed below. You can write, call or use the contact form."],
    capabilities: [
      { title: "Office", detail: "Floor 141, Burj Khalifa, Downtown, Dubai, UAE." },
      { title: "Email", detail: "contact@themagictracker.com for general and support questions." },
      { title: "Phone", detail: "Toll-free 800 1234 1234, or +971 56 360 1234." },
      { title: "Online", detail: "The contact page takes messages and routes them to the team." }
    ],
    steps: [
      { title: "Choose A Channel", detail: "Email, phone or the contact form, whichever suits you." },
      { title: "Say What You Need", detail: "Include your organization and the question so we can route it." },
      { title: "Get A Reply", detail: "We respond using the channel you used." }
    ],
    benefits: ["Verifiable company address", "Multiple ways to get in touch", "Software that works from any site"],
    faqs: [
      { q: "Do You Have Offices Outside Dubai?", a: "Only the Dubai office is listed here." },
      { q: "Can I Visit In Person?", a: "Please contact us first so we can arrange a time." },
      { q: "Does My Team Need To Be Near Dubai To Use The Product?", a: "No. The product works in a browser and on Android from any location." }
    ],
    related: ["/contact", "/about", "/about/our-team", "/get-the-android-field-app", "/security"]
  },
  {
    slug: "/about/awards-and-recognition",
    title: "Awards & Recognition",
    category: "Company & Main Website",
    parent: "/about",
    audience: "Buyers who look for third-party validation when comparing vendors.",
    purpose: "Be honest that no awards are listed yet and point to better ways to evaluate the product.",
    lead: "We have no awards or third-party recognition to list at this time, and we will not invent any. This page will carry confirmed recognition if and when it is received.",
    problem: ["Awards Can Mislead", "Badges on a vendor site are often hard to verify and say little about whether the software suits your team. Buyers do better by testing the product."],
    solution: ["Evaluate It Directly", "The Beginner plan is free, so you can load your own assets, print labels and run a report before you commit to anything."],
    capabilities: [
      { title: "Free Trial Of The Real Product", detail: "Use the Beginner plan to try the register with your own data." },
      { title: "Plan Comparison", detail: "See exactly what Beginner, Pro and Premium include." },
      { title: "Security Overview", detail: "Read how data isolation and access roles work." },
      { title: "Direct Questions", detail: "Ask the team anything about the product by email or phone." }
    ],
    steps: [
      { title: "Sign Up For Beginner", detail: "No payment is needed to start." },
      { title: "Test A Real Workflow", detail: "Import a CSV, label a few items and scan them." },
      { title: "Judge The Result", detail: "Decide on what you saw, not on a badge." }
    ],
    benefits: ["No unverifiable claims", "A first-hand way to evaluate", "A page ready for confirmed recognition later"],
    faqs: [
      { q: "Has The Magic Tracker Won Any Awards?", a: "None are listed on this site." },
      { q: "Are There Certifications I Can Rely On?", a: "We make no certification claims here. See the security page for what is described about the product." },
      { q: "Where Can I See How Others Use It?", a: "Customer pages will carry published stories when they are available. Until then, try it yourself." }
    ],
    related: ["/about", "/signup", "/pricing/plan-feature-comparison", "/security", "/customers"]
  },
  {
    slug: "/services",
    title: "Services",
    category: "Services & Industries",
    parent: "/",
    audience: "Teams who want help getting started or keeping their asset register in good order.",
    purpose: "Describe the help available around the software, from data import to support.",
    lead: "Software works best when the data going into it is clean and the people using it know the workflow. We help with the practical parts of starting and running The Magic Tracker.",
    problem: ["Setup Is Where Projects Stall", "Existing asset data lives in several spreadsheets with inconsistent columns. Labels need printing, roles need setting and staff need to learn the basics."],
    solution: ["Help With The First Steps", "Our team can guide you through importing assets, setting up labels and roles, and getting people started. Specific scope depends on your plan, so ask us what applies to you."],
    capabilities: [
      { title: "Import Guidance", detail: "Advice on preparing CSV or Excel files so they load cleanly into the register." },
      { title: "Setup Help", detail: "Support configuring categories, locations, users and role-based access." },
      { title: "Training Material", detail: "Guides that walk staff through scanning, allocations, repairs and audits." },
      { title: "Ongoing Support", detail: "Email and phone support for questions as you use the product." }
    ],
    steps: [
      { title: "Describe Your Situation", detail: "Tell us how many assets you hold and where they are tracked today." },
      { title: "Agree What You Need", detail: "We confirm which help is available for your plan." },
      { title: "Get Started", detail: "Import, label and train, with support available throughout." }
    ],
    benefits: ["Fewer mistakes in the first import", "Staff who know the workflow", "A named route for questions"],
    faqs: [
      { q: "Is Implementation Help Included In Every Plan?", a: "Scope depends on your plan. Ask the team through the contact page and we will tell you what applies." },
      { q: "Can You Move Data From Our Spreadsheets?", a: "The product imports CSV and Excel, and we can advise on preparing your files." },
      { q: "How Do I Reach Support?", a: "Email contact@themagictracker.com or call 800 1234 1234." }
    ],
    related: ["/contact", "/guides", "/platform/asset-register", "/pricing", "/get-the-android-field-app"]
  },
  {
    slug: "/industries-we-serve",
    title: "Industries We Serve",
    category: "Services & Industries",
    parent: "/",
    audience: "Operations, IT, finance and facilities leads who want to see how the product fits their sector.",
    purpose: "Introduce the sectors The Magic Tracker supports and link to each solution page.",
    lead: "Every sector tracks assets, but the questions differ. IT wants to know who holds which laptop, while a hospital needs equipment kept serviceable and a plant needs machines maintained on schedule.",
    problem: ["Generic Tools Ignore Sector Habits", "A hospital, a school and a factory track different things for different reasons. A single flat list rarely answers the question each of them is really asking."],
    solution: ["One Platform, Sector-Specific Workflows", "The same register, scanning, maintenance and reporting tools apply across industries. The solution pages show how each sector uses them."],
    capabilities: [
      { title: "IT Departments", detail: "Track hardware, allocations and returns, as set out on the IT solution page." },
      { title: "Facilities", detail: "Keep building equipment on a maintenance schedule." },
      { title: "Manufacturing", detail: "Record machines, tooling and preventive maintenance." },
      { title: "Healthcare, Education, Finance And Audit", detail: "Cover equipment, shared resources and audit-ready records in each sector." }
    ],
    steps: [
      { title: "Pick Your Sector", detail: "Open the solution page closest to your work." },
      { title: "Read The Workflow", detail: "See how register, labels and reports apply." },
      { title: "Try It On Your Data", detail: "Start with the free Beginner plan." }
    ],
    benefits: ["Examples framed around your sector", "The same core tools everywhere", "Easy comparison between solution pages"],
    faqs: [
      { q: "My Sector Is Not Listed. Can I Still Use It?", a: "Yes. The register and workflows apply to any organization that owns equipment." },
      { q: "Are There Industry-Specific Compliance Features?", a: "We do not claim sector certifications. Audit trails and reports can support your own compliance work." },
      { q: "Where Do I Find Details Per Sector?", a: "Use the solution links below for IT, facilities, manufacturing, healthcare, education and finance and audit." }
    ],
    related: ["/solutions", "/industries-we-serve/it-departments", "/industries-we-serve/facilities-management", "/industries-we-serve/manufacturing-operations", "/industries-we-serve/healthcare-organizations", "/industries-we-serve/education-and-campuses", "/industries-we-serve/finance-and-audit-teams"]
  },
  {
    slug: "/customers",
    title: "Customers",
    category: "Customers & Proof",
    parent: "/customers",
    audience: "Buyers looking for evidence of how other organizations use The Magic Tracker.",
    purpose: "Serve as the hub for customer stories, case studies and testimonials, and explain what is available now.",
    lead: "This section is where customer evidence will live: case studies, testimonials and success stories. We publish only material that customers have approved, so at present there are no customer names or quotes on the site.",
    problem: ["Proof Matters When You Buy Software", "Teams want to know whether the product works for organizations like theirs. Unverified quotes and logos do not help that decision."],
    solution: ["Honest Status, Plus Ways To Verify", "Until stories are published, the best proof is your own trial. You can also ask us about your use case directly."],
    capabilities: [
      { title: "Case Studies", detail: "Longer write-ups of how an organization set up and used the product." },
      { title: "Testimonials", detail: "Short statements from users, published with permission." },
      { title: "Success Stories", detail: "Specific outcomes described in the customer's own terms." },
      { title: "Direct Enquiries", detail: "Ask the team about your sector or scale." }
    ],
    steps: [
      { title: "Browse The Sub-Pages", detail: "Each explains what will appear there." },
      { title: "Run Your Own Trial", detail: "Use Beginner with your own assets." },
      { title: "Talk To Us", detail: "Share your use case and we will answer plainly." }
    ],
    benefits: ["No invented testimonials", "A clear picture of what is published", "A practical alternative to proof pages"],
    faqs: [
      { q: "Are There Customer Names On This Page?", a: "No. We do not list customers until they have agreed to be named." },
      { q: "Can I Speak To An Existing Customer?", a: "We cannot promise this today. Raise it with the team and we will tell you what is possible." },
      { q: "How Can I Evaluate Fit Now?", a: "Try the free Beginner plan and compare it with the feature pages." }
    ],
    related: ["/customers/case-studies", "/customers/testimonials", "/customers/success-stories", "/signup", "/contact"]
  },
  {
    slug: "/customers/case-studies",
    title: "Case Studies",
    category: "Customers & Proof",
    parent: "/customers",
    audience: "Evaluators who want a worked example of an asset tracking rollout.",
    purpose: "Describe what case studies will cover and what to read in the meantime.",
    lead: "Case studies will walk through how an organization moved from scattered records to a managed asset register. No case studies are published yet, and we do not present made-up ones.",
    problem: ["Examples Help You Picture The Work", "Reading a feature list tells you what a product can do, not how a rollout goes. A worked example fills that gap."],
    solution: ["Structured Write-Ups, Once Approved", "Each case study will describe the starting position, the steps taken and the result in the customer's own words, with their permission."],
    capabilities: [
      { title: "Starting Point", detail: "What the organization tracked before, such as spreadsheets or paper lists." },
      { title: "Rollout Steps", detail: "Import, labelling, allocation and audit setup in the order they happened." },
      { title: "Reports Used", detail: "Which scheduled PDF or Excel reports the team relied on." },
      { title: "Lessons Learned", detail: "What the team would do again and what they would change." }
    ],
    steps: [
      { title: "Read The Guides", detail: "Our guides cover rollout steps today." },
      { title: "Pilot A Small Group", detail: "Try one location or category first." },
      { title: "Share Your Results", detail: "If you would like to be featured, contact the team." }
    ],
    benefits: ["Only genuine, approved write-ups", "Guides that cover the same ground now", "A route to being featured"],
    faqs: [
      { q: "Why Are There No Case Studies Yet?", a: "We publish them only with the customer's agreement and have none to show today." },
      { q: "Where Can I Learn Rollout Steps Now?", a: "The guides section covers setup, labelling, scanning and audits." },
      { q: "Can My Organization Be A Case Study?", a: "Contact the team at contact@themagictracker.com to discuss it." }
    ],
    related: ["/customers", "/guides", "/resources", "/customers/success-stories", "/platform/field-audits-and-audit-cycles"]
  },
  {
    slug: "/customers/testimonials",
    title: "Testimonials",
    category: "Customers & Proof",
    parent: "/customers",
    audience: "Buyers who want to hear from people already using the product.",
    purpose: "Explain how testimonials will be handled and how to evaluate the product without them.",
    lead: "Testimonials will appear here once users have agreed to share them. We have none published today and will not write quotes on anyone's behalf.",
    problem: ["Quotes Can Be Fabricated", "Anonymous praise on a vendor page is easy to write and hard to check. It tells you little about how the software behaves when you use it."],
    solution: ["Verifiable By Design", "When we publish testimonials they will be attributed with permission. Until then, a free account lets you form your own view."],
    capabilities: [
      { title: "Attributed Quotes", detail: "Each quote will name its source, with consent." },
      { title: "Context", detail: "What the user was trying to achieve with the product." },
      { title: "Feature Links", detail: "Pointers to the feature each comment refers to." },
      { title: "Feedback Channel", detail: "A way to send us your own comments." }
    ],
    steps: [
      { title: "Use The Product", detail: "Start on the free Beginner plan." },
      { title: "Tell Us What You Think", detail: "Send feedback to contact@themagictracker.com." },
      { title: "Opt In If You Wish", detail: "We publish only if you agree in writing." }
    ],
    benefits: ["No made-up praise", "Honest wait for real feedback", "Control for contributors"],
    faqs: [
      { q: "Are The Quotes On The Site Real?", a: "There are no quotes on the site. Any added later will be approved by their authors." },
      { q: "How Do I Leave Feedback?", a: "Email contact@themagictracker.com or use the contact page." },
      { q: "Can I Ask Not To Be Quoted?", a: "Yes. Nothing is published without your consent." }
    ],
    related: ["/customers", "/customers/case-studies", "/customers/success-stories", "/signup", "/contact"]
  },
  {
    slug: "/customers/success-stories",
    title: "Success Stories",
    category: "Customers & Proof",
    parent: "/customers",
    audience: "Decision makers who want outcome-focused examples.",
    purpose: "Explain what success stories will show and what outcomes The Magic Tracker is designed to support.",
    lead: "Success stories will describe outcomes that customers report in their own terms. None are published yet, so we describe instead what the product is built to improve.",
    problem: ["Outcomes Are Hard To Promise", "Vendors often quote figures nobody can check. The honest answer to \"what will I gain?\" depends on your current records and habits."],
    solution: ["Describe The Mechanisms", "The product makes lost items easier to find, maintenance easier to schedule and audits easier to prepare. Real stories will follow when customers choose to share them."],
    capabilities: [
      { title: "Finding Assets", detail: "Scanning and allocation history show where an item was last recorded." },
      { title: "Planned Upkeep", detail: "Preventive maintenance schedules prompt work before failures." },
      { title: "Audit Readiness", detail: "Audit records and exports are ready when a reviewer asks." },
      { title: "Informed Purchasing", detail: "Depreciation and procurement records inform replacement decisions." }
    ],
    steps: [
      { title: "Define Your Measure", detail: "Choose one thing to improve, such as audit time." },
      { title: "Set A Baseline", detail: "Note how you handle it today." },
      { title: "Compare After Use", detail: "Check again after a few weeks on the platform." }
    ],
    benefits: ["No invented figures", "A method to measure your own results", "Stories added only when approved"],
    faqs: [
      { q: "Can You Tell Me How Much I Will Save?", a: "No. Savings depend on your situation and we do not quote figures we cannot support." },
      { q: "Will You Add Real Stories?", a: "Yes, when customers agree to share them." },
      { q: "Who Can I Talk To About My Goals?", a: "Contact the team and describe what you want to improve." }
    ],
    related: ["/customers", "/customers/case-studies", "/analytics", "/platform/preventive-maintenance", "/contact"]
  },
  {
    slug: "/insights/blog",
    title: "Blog",
    category: "Content Library",
    parent: "/insights",
    audience: "Asset, IT and facilities managers who read for practical ideas.",
    purpose: "Describe the kind of articles the blog will carry and point to existing guides.",
    lead: "The blog is for short, practical articles on tracking assets, planning maintenance and preparing for audits. No posts are listed yet, and our guides already cover the core topics.",
    problem: ["Asset Advice Is Scattered", "Good practice on labelling, allocation and maintenance is spread across vendor manuals and forums. Teams often reinvent it."],
    solution: ["Focused, Usable Articles", "Posts will be written around a single task and tied to features you can try. For now, start with the guides and resources."],
    capabilities: [
      { title: "How-To Articles", detail: "Step-by-step help for labels, scanning and imports." },
      { title: "Practice Notes", detail: "Ideas for maintenance schedules and audit routines." },
      { title: "Product Updates", detail: "Plain descriptions of what has changed in the platform." },
      { title: "Linked Guides", detail: "Each post will point to the matching guide page." }
    ],
    steps: [
      { title: "Start With The Guides", detail: "They cover the main workflows today." },
      { title: "Browse Resources", detail: "Find templates and reference material." },
      { title: "Suggest A Topic", detail: "Email contact@themagictracker.com with what you would like covered." }
    ],
    benefits: ["Practical over promotional", "Everything tied to a feature", "Topics shaped by readers"],
    faqs: [
      { q: "How Often Is The Blog Updated?", a: "No schedule is published. We will post when we have something useful to say." },
      { q: "Is There A Newsletter?", a: "None is advertised on this page." },
      { q: "Where Should I Read First?", a: "The guides page is the best starting point." }
    ],
    related: ["/resources", "/guides", "/insights", "/insights/whitepapers", "/features"]
  },
  {
    slug: "/insights",
    title: "Insights",
    category: "Content Library",
    parent: "/resources",
    audience: "Managers who want to understand what their asset data is telling them.",
    purpose: "Explain the sort of analysis the Insights section will cover, linked to the analytics features.",
    lead: "Insights is about reading your asset data well: what ageing equipment, repair patterns and use can tell you. The content here is being prepared, and the analytics pages show the underlying capability today.",
    problem: ["Data Without Interpretation", "A register full of records does not automatically answer questions. Teams need help turning counts and dates into decisions."],
    solution: ["Interpretation Tied To Your Reports", "Insights pieces will explain how to read depreciation, repair history and allocation reports. The analytics pages describe what the product reports on now."],
    capabilities: [
      { title: "Depreciation Reading", detail: "How to interpret asset value over time for planning." },
      { title: "Repair Patterns", detail: "Spotting items that repeatedly need attention." },
      { title: "Allocation Trends", detail: "Seeing which assets sit idle and which are heavily used." },
      { title: "Scheduled Reports", detail: "Using PDF and Excel reports to share findings." }
    ],
    steps: [
      { title: "Collect Clean Records", detail: "Keep allocations and repairs updated." },
      { title: "Run A Report", detail: "Use the analytics tools to produce it." },
      { title: "Act On One Finding", detail: "Pick one change and review it next cycle." }
    ],
    benefits: ["Better questions from your data", "Reports that reach the right people", "A path from numbers to action"],
    faqs: [
      { q: "Is There Published Research Here?", a: "Not yet. This section will not cite statistics we cannot source." },
      { q: "Where Are Reporting Features Described?", a: "On the analytics page." },
      { q: "Can Reports Be Scheduled?", a: "Yes. Scheduled PDF and Excel reports are part of the platform." }
    ],
    related: ["/analytics", "/resources", "/insights/reports", "/guides", "/platform/asset-register"]
  },
  {
    slug: "/insights/reports",
    title: "Reports",
    category: "Content Library",
    parent: "/insights",
    audience: "Finance, audit and operations staff who need to know what reports the product produces.",
    purpose: "Explain the reports library and the scheduled report features available in the product.",
    lead: "This page covers the reports you can produce from The Magic Tracker and the written reports we may publish later. No industry research reports are published yet.",
    problem: ["Reports Are Rebuilt By Hand", "Many teams copy figures into a spreadsheet each month. It takes time, and two people often end up with different numbers."],
    solution: ["Reports Straight From The Register", "The platform produces scheduled PDF and Excel reports from live records, so everyone receives the same figures on the same schedule."],
    capabilities: [
      { title: "Scheduled Delivery", detail: "Reports run on a timetable and arrive as PDF or Excel." },
      { title: "Asset Listings", detail: "Export the register with status, location and owner." },
      { title: "Maintenance And Repair Views", detail: "See upcoming and completed work." },
      { title: "Depreciation Summaries", detail: "Support finance with value-over-time figures." }
    ],
    steps: [
      { title: "Choose A Report", detail: "Pick the data you need to share." },
      { title: "Set A Schedule", detail: "Decide when and to whom it goes." },
      { title: "Review The Output", detail: "Check the PDF or Excel file and adjust." }
    ],
    benefits: ["One source of figures", "Less manual copying", "Regular delivery without reminders"],
    faqs: [
      { q: "Can Reports Be Emailed Automatically?", a: "Yes, through scheduled reports and your Gmail or custom SMTP setup." },
      { q: "Can I Get Data In Excel?", a: "Yes. Excel and CSV export are supported." },
      { q: "Are There Downloadable Industry Reports?", a: "No, none are published at present." }
    ],
    related: ["/analytics", "/resources", "/insights", "/integrations/rest-api-overview", "/features"]
  },
  {
    slug: "/insights/whitepapers",
    title: "Whitepapers",
    category: "Content Library",
    parent: "/insights",
    audience: "Senior evaluators who prefer detailed documents when reviewing a vendor.",
    purpose: "Set expectations for whitepapers and list where detailed information lives today.",
    lead: "Whitepapers will cover subjects such as asset lifecycle management and audit preparation in more depth than a blog post. None are available to download yet.",
    problem: ["Deep Questions Need Deep Answers", "Security reviewers and finance leads need more detail than a features page gives. A downloadable paper suits that need."],
    solution: ["Detail Available Now, Papers Later", "The security, features and comparison pages hold the substance today, and you can ask the team for specifics."],
    capabilities: [
      { title: "Lifecycle Topics", detail: "From purchase through allocation, repair and disposal." },
      { title: "Audit Preparation", detail: "How records and exports support a review." },
      { title: "Data Portability", detail: "How import, export and the REST API keep your data movable." },
      { title: "Security Overview", detail: "How isolation and role-based access are applied." }
    ],
    steps: [
      { title: "Read The Security Page", detail: "It covers data isolation and access." },
      { title: "Review Features And Comparisons", detail: "See how capabilities line up." },
      { title: "Request Detail", detail: "Ask the team for anything not yet written down." }
    ],
    benefits: ["No placeholder downloads", "Substantive pages available today", "Direct access to answers"],
    faqs: [
      { q: "Is There A Whitepaper I Can Download?", a: "Not at the moment." },
      { q: "Where Is Security Described?", a: "On the security page." },
      { q: "Can I Ask A Specific Technical Question?", a: "Yes, write to contact@themagictracker.com." }
    ],
    related: ["/security", "/features", "/the-magic-tracker-vs-spreadsheets-vs-cmms", "/resources", "/integrations/rest-api-overview"]
  },
  {
    slug: "/insights/webinars",
    title: "Webinars",
    category: "Content Library",
    parent: "/insights",
    audience: "Teams who prefer to learn the product through live or recorded sessions.",
    purpose: "Explain that no webinars are scheduled or recorded here yet and offer alternatives.",
    lead: "We have no webinars scheduled or recorded to list, and we will not show dates we cannot confirm. When sessions exist, they will be announced here.",
    problem: ["People Learn In Different Ways", "Some prefer to watch a walkthrough rather than read. Without one, they may put off learning how scanning or audits work."],
    solution: ["Written Guides And Direct Help For Now", "Guides cover the same workflows, and the team can talk you through anything by phone."],
    capabilities: [
      { title: "Product Walkthroughs", detail: "Planned format for showing register, labels and scanning." },
      { title: "Topic Sessions", detail: "Possible deep dives into maintenance or audits." },
      { title: "Written Equivalents", detail: "Guides that cover the same ground today." },
      { title: "Personal Help", detail: "Talk to support on 800 1234 1234." }
    ],
    steps: [
      { title: "Read A Guide", detail: "Choose the workflow you want to learn." },
      { title: "Try It", detail: "Use the free Beginner plan." },
      { title: "Ask For A Walkthrough", detail: "Contact the team to discuss options." }
    ],
    benefits: ["No misleading event dates", "Alternatives that work today", "Personal assistance on request"],
    faqs: [
      { q: "When Is The Next Webinar?", a: "None is scheduled on this site." },
      { q: "Will Recordings Be Available?", a: "If we run sessions, we will say here whether recordings are offered." },
      { q: "Can Someone Show Me The Product?", a: "Contact the team and ask." }
    ],
    related: ["/guides", "/resources", "/insights/events", "/get-the-android-field-app", "/contact"]
  },
  {
    slug: "/insights/events",
    title: "Events",
    category: "Content Library",
    parent: "/insights",
    audience: "Customers and partners who want to meet the team or attend sessions.",
    purpose: "State that no events are listed and show how to arrange a meeting with the team.",
    lead: "There are no events listed on this site at the moment. We will post dates only once they are confirmed.",
    problem: ["Event Listings Go Stale", "Outdated event pages waste visitors' time and damage trust. Listing only confirmed events avoids that."],
    solution: ["Meet The Team Another Way", "You can arrange a conversation with us directly, by phone, email or at our Dubai office."],
    capabilities: [
      { title: "Meeting Requests", detail: "Ask for a call or demonstration through the contact page." },
      { title: "Office Visits", detail: "Arrange a visit to Floor 141, Burj Khalifa, Downtown, Dubai." },
      { title: "Phone", detail: "Call 800 1234 1234 or +971 56 360 1234." },
      { title: "Future Listings", detail: "Confirmed events will be added here." }
    ],
    steps: [
      { title: "Contact Us", detail: "Say what you would like to discuss." },
      { title: "Agree A Time", detail: "We propose a slot that suits you." },
      { title: "Meet", detail: "By phone, video or in person as agreed." }
    ],
    benefits: ["Only confirmed information", "Several ways to meet", "Clear future expectations"],
    faqs: [
      { q: "Are You Attending Any Trade Shows?", a: "None are listed here." },
      { q: "Can I Book A Demonstration?", a: "Yes. Use the contact page to request one." },
      { q: "Where Will Future Events Appear?", a: "On this page and in the resources section." }
    ],
    related: ["/contact", "/insights/webinars", "/resources", "/about/locations", "/guides"]
  }
];
