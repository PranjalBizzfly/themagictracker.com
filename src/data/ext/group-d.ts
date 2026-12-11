import type { ExtPage } from "../extended-types";

type Pair = [string, string];

function p(
  slug: string,
  title: string,
  audience: string,
  purpose: string,
  lead: string,
  problem: Pair,
  solution: Pair,
  caps: Pair[],
  steps: Pair[],
  benefits: string[],
  faqs: Pair[],
  related: string[],
): ExtPage {
  return {
    slug,
    title,
    category: "Deals & Offers",
    parent: "/deals",
    audience,
    purpose,
    lead,
    problem,
    solution,
    capabilities: caps.map(([t, d]) => ({ title: t, detail: d })),
    steps: steps.map(([t, d]) => ({ title: t, detail: d })),
    benefits,
    faqs: faqs.map(([q, a]) => ({ q, a })),
    related,
  };
}

export const GROUP_D: ExtPage[] = [
  p(
    "/deals",
    "Deals",
    "Anyone comparing the cost of The Magic Tracker or waiting for a good time to start.",
    "Explains how offers on The Magic Tracker are announced and confirmed, and where to see current plans.",
    "This section collects the seasonal and occasion pages we may use when an offer is running. Nothing here is a standing discount, and each page explains why the occasion matters for people who look after equipment.",
    ["Offers Are Easy To Misread", "Promotions often come with unclear terms, countdown timers and claims that are hard to check. Asset-owning teams usually need a clear answer on cost before they commit to a tool they will use for years."],
    ["Published Plans First, Offers In Writing", "The current plans on the pricing page are the reference point, and Beginner is free today. If an offer runs, it is announced on the matching page here and confirmed in writing before you buy."],
    [
      ["Start Free, Decide Later", "Set up a register on the free Beginner plan and judge the product on real data before any spend."],
      ["Check Current Plans", "Compare Beginner, Pro and Premium, monthly or yearly, on the pricing page."],
      ["Ask About Offers", "Message sales to ask whether any offer applies to your team size and plan."],
      ["Plan Around Your Calendar", "Use each occasion page to line up audits, maintenance or onboarding with a natural point in your year."],
    ],
    [["Read The Current Plans", "Open the pricing page and note which plan fits your asset count and users."], ["Check The Occasion Page", "If a campaign is running it is described on its page with written terms."], ["Confirm In Writing", "Ask sales to confirm any offer by email before you purchase."]],
    ["You can judge value from published plans without waiting for a sale.", "Offer terms are written down, not implied.", "Starting free keeps the decision low risk."],
    [["Is There A Discount Running Now?", "Any offer is announced on its page in this section when a campaign runs. If none is shown, the published plans on the pricing page apply."], ["How Are Offers Confirmed?", "In writing, before purchase. Email contact@themagictracker.com or use the sales contact page to ask."], ["Can I Change Plan Later?", "Yes. You can upgrade or downgrade at any time, and plan price changes take effect from the next billing period with advance notice."]],
    ["/pricing", "/pricing/free-plan", "/pricing/plan-feature-comparison", "/contact/contact-sales", "/signup"],
  ),

  p(
    "/deals/black-friday",
    "Black Friday",
    "Operations, finance and IT teams who plan tool purchases around the end of the financial year.",
    "Explains how Black Friday relates to asset tracking purchases and how any offer is announced and confirmed.",
    "Late November is when many teams review budgets that are about to expire. If a Black Friday offer runs for The Magic Tracker, it is announced here and confirmed in writing first.",
    ["Budget Is Spent In A Rush", "Remaining budget is often committed in a few days, and tools bought that way tend to arrive without a plan for who will maintain the data. A register that nobody owns goes stale within months."],
    ["Decide The Use Case Before The Price", "Work out what you need to track and who looks after it, then compare the published plans. Any Black Friday offer is a bonus on a plan you have already chosen, not a reason to choose one."],
    [
      ["Draft The Asset Register", "Import a CSV or Excel list of current equipment so you can see how complete your records are."],
      ["Label Priority Items", "Print QR labels for the equipment that moves most or costs most."],
      ["Test Scanning", "Use browser or Android scanning to check a handful of items end to end."],
      ["Set Roles", "Give owners and viewers role-based access before inviting the wider team."],
    ],
    [["Start On Beginner", "Create a free account, no credit card, and load a sample of assets."], ["Choose A Plan", "Compare Pro and Premium on the pricing page against your real needs."], ["Ask About Offers", "Contact sales for any Black Friday terms and get them confirmed in writing."]],
    ["You test with your own data before paying.", "Budget decisions rest on published plans.", "Offer terms are never assumed."],
    [["Is There A Black Friday Discount?", "None is promised on this page. If a campaign runs, the terms appear here and are confirmed in writing before purchase."], ["Do I Need To Buy During The Sale?", "No. The published plans are available throughout the year and Beginner is free today."], ["How Do I Ask About Current Offers?", "Use the sales contact page or email contact@themagictracker.com."]],
    ["/pricing", "/pricing/free-plan", "/pricing/monthly-vs-yearly-billing", "/contact/contact-sales", "/platform"],
  ),

  p(
    "/deals/cyber-monday",
    "Cyber Monday",
    "Small IT and operations teams buying software online who want a quick, low-risk start.",
    "Describes how a software-focused team can use Cyber Monday to start an asset tracking trial and ask about offers.",
    "Cyber Monday is aimed at software buyers, which makes it a reasonable moment to try something properly. Any offer on The Magic Tracker would be posted here and confirmed in writing.",
    ["Online Deals Favour Speed Over Fit", "A quick checkout encourages buying before checking that import, scanning and reporting work with your data. Switching later costs more than a few days of testing."],
    ["Test First, Then Buy", "The free Beginner plan lets you confirm the fit with your own equipment list. If you then want a paid plan, you can ask whether any offer applies and receive the answer by email."],
    [
      ["Import Existing Lists", "Bring in spreadsheets of laptops, phones or tools using CSV or Excel import."],
      ["Scan From A Phone", "Try Android or browser scanning on real labels."],
      ["Export Your Data", "Confirm you can export to CSV or Excel at any time."],
      ["Schedule A Report", "Set a PDF or Excel report to be sent on a regular schedule."],
    ],
    [["Create An Account", "Sign up for Beginner without a card."], ["Run A Small Trial", "Track one team or location for a week."], ["Confirm Terms", "Ask sales to confirm any current offer in writing before upgrading."]],
    ["You see results before committing.", "Data can be exported, so trying carries little lock-in.", "Terms come in writing, not in a countdown."],
    [["Does Cyber Monday Bring A Special Price?", "Not unless an offer is announced on this page. Published plans and Beginner being free are the baseline."], ["Can I Upgrade After The Day Has Passed?", "Yes. You can upgrade or downgrade at any time."], ["Who Confirms An Offer?", "Sales confirms it in writing before purchase. Contact them through the sales page or contact@themagictracker.com."]],
    ["/signup", "/pricing", "/get-the-android-field-app", "/features", "/contact/contact-sales"],
  ),

  p(
    "/deals/11-11-singles-day",
    "11.11 Singles' Day",
    "Teams that buy tools in November, including groups outside the usual Western sales calendar.",
    "Explains how 11.11 fits into a November planning window for asset tracking, with offers confirmed in writing.",
    "11 November is a large online shopping date in many regions, and it falls neatly before year-end budget closes. Any 11.11 offer from The Magic Tracker would be announced here and confirmed in writing.",
    ["Mid-November Is A Quiet Planning Gap", "Year-end is close but not yet urgent, so asset tidying keeps slipping. By December the audit is rushed and gaps are found too late."],
    ["Use The Date As A Starting Line", "Start the register in November so there is time to fix records before year-end. Pricing comes from the published plans, with any offer clarified by sales."],
    [
      ["Set Up Locations", "Record sites, rooms and storage areas so assets have a place."],
      ["Register High-Value Items", "Add purchase date and cost, which feed later depreciation work."],
      ["Allocate Equipment", "Link assets to the people or teams who hold them."],
      ["Invite A Colleague", "Add a second user so ownership does not rest on one person."],
    ],
    [["Start Free", "Open a Beginner account."], ["Build The Core Register", "Aim for your top assets, not everything at once."], ["Ask About 11.11 Terms", "Email sales; any terms are confirmed in writing."]],
    ["A November start leaves time for corrections.", "Costs stay predictable from published plans.", "No pressure to decide on the day."],
    [["Is There An 11.11 Offer?", "Only if one is announced on this page. None is promised."], ["Do I Need A Credit Card To Start?", "No. Beginner is free and needs no credit card."], ["How Will I Know The Terms?", "They are confirmed in writing by sales before you purchase."]],
    ["/pricing/free-plan", "/platform/depreciation-and-gst-credit", "/signup", "/contact/contact-sales", "/guides"],
  ),

  p(
    "/deals/christmas-offers",
    "Christmas Offers",
    "Facilities, schools, retail and office teams preparing for a holiday shutdown.",
    "Explains how a holiday shutdown is a practical time to prepare an asset register, and how seasonal offers are confirmed.",
    "Before a holiday closure, equipment is lent, stored or left in empty buildings. A Christmas offer, if one is run, will be posted on this page and confirmed in writing.",
    ["Equipment Goes Missing Over A Break", "Laptops go home, kit is left in offices and nobody records who has what. In January the questions begin and no one can answer them."],
    ["Record The Handover", "Allocate each item to a person before the break and note where unattended equipment is stored. When people return, you can check the list instead of guessing."],
    [
      ["Allocate Loan Equipment", "Record who takes which device and when it is due back."],
      ["Label Stored Kit", "Attach QR labels so returned items are scanned in quickly."],
      ["Log Repairs", "Note faults reported before the break so work is not forgotten."],
      ["Set A Return Report", "Schedule a report listing everything still allocated after a set date."]
    ],
    [["Make The List", "Import or add the assets people will take away."], ["Allocate", "Assign each item and record location."], ["Check On Return", "Scan items back in and review gaps."]],
    ["January starts with a clear picture.", "Responsibility is recorded, not remembered.", "Costs are checked against published plans."],
    [["Is There A Christmas Discount?", "No discount is promised here. If one runs it is shown on this page and confirmed in writing before purchase."], ["Is Beginner Enough For A Small Team?", "It may be, depending on your asset count. Check the limits page for current figures."], ["Where Do I Ask About Offers?", "The sales contact page or contact@themagictracker.com."]],
    ["/pricing/plan-limits-and-quotas-explained", "/platform", "/features", "/contact/contact-sales", "/pricing/free-plan"],
  ),

  p(
    "/deals/new-year-offers",
    "New Year Offers",
    "Team leads who want a clean, accurate register for the coming year.",
    "Describes how January is a good time to set up a tidy asset register, and how any New Year offer is confirmed.",
    "A new year is a natural point to replace the old spreadsheet with something the whole team can use. If a New Year offer runs, it will be described here and confirmed in writing.",
    ["Last Year's Spreadsheet Carries Over", "Duplicates, missing serial numbers and unclear owners get copied into each new year. Cleaning them takes a day, but only if someone starts."],
    ["Start From A Clean Register", "Import, review and correct records in one pass, then keep them current with scanning and allocations. The plan you pick comes from the published pricing."],
    [
      ["Import And Clean", "Load existing sheets and fix duplicates and gaps."],
      ["Set Maintenance Schedules", "Add recurring service for equipment that needs it."],
      ["Define Roles", "Decide who can edit and who can only view."],
      ["Plan The Year's Reports", "Schedule monthly PDF or Excel summaries."]
    ],
    [["Import Last Year's Data", "Use CSV or Excel import."], ["Review Gaps", "Fill serial numbers, owners and locations."], ["Schedule Routines", "Set maintenance and reports for the year."]],
    ["A single source of truth from January.", "Maintenance is planned rather than reactive.", "Reports arrive without manual effort."],
    [["Is There A New Year Discount?", "Only if announced on this page. Terms are confirmed in writing before purchase."], ["Can I Start In The Middle Of January?", "Yes. Plans can be started or changed at any time."], ["What If I Choose Yearly Billing?", "Billing cycle details are on the billing cycles page, and any offer is confirmed by sales."]],
    ["/pricing/monthly-vs-yearly-billing", "/platform/preventive-maintenance", "/analytics", "/signup", "/contact/contact-sales"],
  ),

  p(
    "/deals/boxing-day",
    "Boxing Day",
    "Teams in UK and Commonwealth markets who shop or plan on 26 December.",
    "Explains how Boxing Day relates to post-holiday asset checks and how any offer would be confirmed.",
    "The days after Christmas are quiet in many offices, which suits slow, careful jobs. A Boxing Day offer, if there is one, will be posted here and confirmed in writing.",
    ["Quiet Weeks Pass Without Progress", "Teams mean to tidy their records during the holidays but lack a clear first step. The time passes and January brings the usual rush."],
    ["Pick One Small Job", "Choose a single room, vehicle or cupboard and record what is there. It is a modest task that gives you a tested process for later."],
    [
      ["Record One Location", "Add assets for a single site and check them against reality."],
      ["Print A Few Labels", "Test QR label printing and attachment."],
      ["Try The Mobile App", "Scan items using the Android app or a browser."],
      ["Note Faults", "Log repairs found while checking."]
    ],
    [["Choose The Area", "A single room is enough."], ["Count And Record", "Add each item to the register."], ["Review", "See what was missing or duplicated."]],
    ["A small job done properly beats a large one abandoned.", "You learn how the workflow feels before scaling.", "No spend is needed to try it."],
    [["Is There A Boxing Day Sale?", "None is promised. Any campaign is shown here and confirmed in writing before purchase."], ["Will Support Be Available Over The Holidays?", "Response times are described on the contact page; please check there."], ["Can I Try Without Paying?", "Yes, Beginner is free and needs no credit card."]],
    ["/get-the-android-field-app", "/signup", "/contact", "/pricing/free-plan", "/guides"],
  ),

  p(
    "/deals/year-end-clearance",
    "Year-End Clearance",
    "Finance and operations staff closing the financial year.",
    "Explains why year-end is when asset audits and depreciation closing happen, and how offers are confirmed.",
    "Year-end is when finance asks for an asset list that matches what is physically there. If a year-end offer runs, it will be on this page and confirmed in writing before you buy.",
    ["Books And Shelves Disagree", "The fixed asset list says one thing and the stock room says another. Differences are found during the audit, when there is the least time to trace them."],
    ["Reconcile Before The Deadline", "Count assets in the field, flag differences and run depreciation from the same records. A single register keeps finance and operations looking at the same list."],
    [
      ["Field Audits", "Scan assets on site and mark found, missing or moved."],
      ["Depreciation", "Calculate depreciation from purchase cost and date."],
      ["Disposal Records", "Record retired or sold items so they leave the active list."],
      ["Export For Finance", "Send an Excel report to your accountant."]
    ],
    [["Plan The Count", "Choose sites and a date for each."], ["Audit", "Scan and note differences."], ["Close", "Run depreciation and export the reports."]],
    ["Audit differences are found earlier.", "Depreciation uses recorded data.", "Finance receives a clear export."],
    [["Is This A Clearance Sale?", "The name refers to clearing audit tasks. No discount is promised; any offer is announced here and confirmed in writing."], ["Can I Run An Audit On The Free Plan?", "Check the limits page for what Beginner includes today."], ["Who Can I Ask About Year-End Pricing?", "Contact sales or email contact@themagictracker.com."]],
    ["/platform/field-audits-and-audit-cycles", "/platform/depreciation-and-gst-credit", "/pricing/plan-limits-and-quotas-explained", "/analytics", "/contact/contact-sales"],
  ),

  p(
    "/deals/easter-offers",
    "Easter Offers",
    "Schools, venues and offices that use the Easter break for tidying and planning.",
    "Explains how the Easter break can be used for equipment checks, and how any offer is confirmed.",
    "Easter often means a few days of reduced activity and a natural pause in the spring term. Any Easter offer from The Magic Tracker would be posted here and confirmed in writing.",
    ["Term-Time Leaves No Space", "Equipment checks keep being postponed because everyone is busy. The break is the first realistic window, then the next term begins."],
    ["Use The Break As A Checkpoint", "Check what has been loaned, repaired or lost since the start of the year. Update the register so the next term begins with accurate records."],
    [
      ["Return Checks", "Scan items back in and see what is outstanding."],
      ["Repair Log", "Record faulty items and their repair status."],
      ["Allocation Review", "Reassign equipment for the coming term."],
      ["Summary Report", "Create a short report for managers."]
    ],
    [["Gather Equipment", "Collect loaned items before the break."], ["Scan And Update", "Mark condition and location."], ["Share The Report", "Send it to the people who decide on replacements."]],
    ["Next term starts with known stock.", "Repairs are not forgotten.", "Replacement decisions use records."],
    [["Is There An Easter Discount?", "Not by default. If one is announced it is described on this page and confirmed in writing."], ["Can I Use It For A School?", "Yes, organizations of many kinds use it; talk to sales for specific needs."], ["How Do I Ask About Offers?", "Use the sales contact page."]],
    ["/solutions", "/platform/preventive-maintenance", "/get-the-android-field-app", "/contact/contact-sales", "/pricing"],
  ),

  p(
    "/deals/valentines-day",
    "Valentine's Day",
    "Event, hospitality and retail teams who are busy in February.",
    "Explains how February event peaks relate to equipment readiness and how any offer is confirmed.",
    "For hospitality and events, Valentine's Day is a busy night where equipment must simply work. If The Magic Tracker runs an offer around the date, it is posted here and confirmed in writing.",
    ["Busy Nights Expose Weak Equipment", "Ovens, speakers, tablets and card readers are only noticed when they fail in service. A short check beforehand is cheaper than a failure on the night."],
    ["Check Before The Peak", "Schedule a pre-event check for the equipment you rely on, and log anything that needs attention. After the event, record what was used and where it went."],
    [
      ["Pre-Event Checklists", "Schedule checks on critical equipment."],
      ["Repair Tracking", "Record faults and who is fixing them."],
      ["Spare Allocation", "Record spare units so replacements are quick."],
      ["Post-Event Return", "Scan equipment back in afterwards."]
    ],
    [["List Critical Items", "Mark the equipment you cannot be without."], ["Schedule Checks", "Set a date a week before."], ["Review Afterwards", "Note what failed and why."]],
    ["Fewer surprises during service.", "Spare equipment is known in advance.", "Post-event records feed next year's plan."],
    [["Is There A Valentine's Offer?", "None is promised. Any offer is announced here and confirmed in writing."], ["Can I Schedule Checks On A Recurring Basis?", "Yes, preventive maintenance covers recurring schedules."], ["Where Do I Ask?", "Email contact@themagictracker.com or use the sales page."]],
    ["/platform/preventive-maintenance", "/solutions", "/features", "/contact/contact-sales", "/pricing"],
  ),

  p(
    "/deals/summer-sale",
    "Summer Sale",
    "Facilities and operations teams who schedule maintenance in the warmer months.",
    "Explains why summer suits preventive maintenance and how any Summer Sale offer is confirmed.",
    "Summer is when many sites run lighter and maintenance can be done without disrupting work. Any Summer Sale offer, if one runs, would be posted here and confirmed in writing.",
    ["Maintenance Is Done Only After A Fault", "Servicing is delayed until something breaks, often in the busiest season. Then the repair is urgent and the cost is higher."],
    ["Schedule Service While It Is Quiet", "Set recurring tasks for equipment while demand is lower, and record what was done. Over time the schedule replaces the memory of whoever did it last."],
    [
      ["Recurring Service Tasks", "Set intervals for inspections and servicing."],
      ["Assign Technicians", "Give each task an owner."],
      ["Repair History", "Keep a record of each fault and fix."],
      ["Upcoming Service View", "See what is due in the coming weeks."]
    ],
    [["List Equipment That Needs Service", "Start with the most critical."], ["Set Intervals", "Match manufacturer guidance."], ["Review Monthly", "Check the due list and adjust."]],
    ["Work happens at quieter times.", "Records show the service history.", "Fewer failures in peak season."],
    [["Is There A Summer Sale?", "Not unless announced on this page. Any terms are confirmed in writing before purchase."], ["Does Maintenance Need The Pro Plan?", "Check the plan pages for what each includes."], ["How Can I Ask About Offers?", "Contact sales."]],
    ["/platform/preventive-maintenance", "/pricing/pro-plan", "/pricing/plan-feature-comparison", "/contact/contact-sales", "/analytics"],
  ),

  p(
    "/deals/back-to-business",
    "Back To Business",
    "Managers returning in September or January who need to restart operations cleanly.",
    "Describes how a return from a holiday period suits a register refresh and how any offer is confirmed.",
    "After a long break, teams find equipment in different places from where they left it. Any Back to Business offer would be announced here and confirmed in writing.",
    ["Restarts Begin With Questions", "Who has the projector, which laptops need updates, and what was left unfinished? The first week goes on finding answers."],
    ["Begin With A Status Check", "Scan equipment, review open repairs and confirm allocations in the first days. The register then tells you where to focus."],
    [
      ["Open Repair Review", "Check which repairs are still waiting."],
      ["Re-Allocation", "Move equipment to the right team."],
      ["New Starter Setup", "Allocate kit to new staff."],
      ["Role Review", "Update who has access."]
    ],
    [["Run A Quick Scan", "Check the key locations."], ["Fix The Exceptions", "Update allocations and repairs."], ["Set The Month's Reports", "Schedule recurring summaries."]],
    ["The first week is spent on work, not searching.", "New staff receive equipment promptly.", "Access reflects the current team."],
    [["Is There A Back To Business Offer?", "Only if announced here; terms are confirmed in writing."], ["Can I Add Users Mid-Plan?", "Plan limits are on the limits page; contact sales if you need more."], ["Where Can I See Prices?", "On the pricing page."]],
    ["/pricing/plan-limits-and-quotas-explained", "/platform", "/features", "/contact/contact-sales", "/pricing"],
  ),

  p(
    "/deals/spring-sale",
    "Spring Sale",
    "Teams planning the year's maintenance and equipment refresh in March to May.",
    "Explains how spring suits maintenance planning and how any Spring Sale offer is confirmed.",
    "Spring is when many teams plan the year's servicing, before summer peaks. Any Spring Sale offer would be posted here and confirmed in writing.",
    ["Plans Exist Only In Someone's Head", "The yearly service list lives in an email or a notebook. When a person leaves, the plan leaves too."],
    ["Put The Schedule In The System", "Record service dates, owners and history in one place so the plan survives staff changes. Reports then show what is complete and what is late."],
    [
      ["Annual Service Calendar", "Plan service dates across the year."],
      ["Assign Responsibilities", "Name an owner for each task."],
      ["Service Reports", "Schedule PDF reports of completed work."],
      ["Equipment Lifecycle View", "Review age and condition for replacement."]
    ],
    [["List Equipment", "Group by type and site."], ["Plan Dates", "Set service intervals."], ["Review In Summer", "Check progress against the plan."]],
    ["Plans outlive individuals.", "Late work is visible.", "Replacement decisions have data behind them."],
    [["Is There A Spring Sale?", "None is promised. Any offer is announced here and confirmed in writing."], ["Can I Pay Yearly?", "Yes, monthly or yearly billing is available; see the billing cycles page."], ["How Do I Contact Sales?", "Use the sales page or email contact@themagictracker.com."]],
    ["/platform/preventive-maintenance", "/pricing/monthly-vs-yearly-billing", "/analytics", "/contact/contact-sales", "/pricing/pro-plan"],
  ),

  p(
    "/deals/anniversary-offers",
    "Anniversary Offers",
    "Existing and prospective customers curious about celebratory offers.",
    "Explains how anniversary offers are handled, which is by written announcement and confirmation.",
    "From time to time we may mark an anniversary with an offer for new or existing customers. If we do, the details appear on this page and are confirmed in writing before you buy.",
    ["Anniversary Offers Can Be Vague", "Some promotions mention a milestone but leave eligibility unclear. You should know exactly who qualifies and what is included."],
    ["Written Terms, Every Time", "If an offer runs, eligibility, included plans and dates are written out here and again in your confirmation. If any term is unclear, ask before purchase."],
    [
      ["Review Your Plan", "Check which plan suits your current asset count."],
      ["Check Your Billing Cycle", "Compare monthly and yearly billing."],
      ["Plan Upgrades", "Consider whether a higher plan helps, such as Pro for maintenance."],
      ["Clean Up Data", "Use the time to tidy records and exports."]
    ],
    [["See Current Plans", "Open the pricing page."], ["Ask Sales", "Ask whether an anniversary offer applies to you."], ["Get It In Writing", "Proceed only once terms are confirmed by email."]],
    ["Eligibility is stated plainly.", "No assumptions about inclusions.", "Existing customers can ask too."],
    [["Is There An Anniversary Offer Now?", "If one is running it is described on this page. Otherwise, published plans apply."], ["Do Existing Customers Qualify?", "That depends on the written terms of any offer; ask sales."], ["How Is It Confirmed?", "By written confirmation before purchase."]],
    ["/pricing", "/pricing/monthly-vs-yearly-billing", "/contact/contact-sales", "/pricing/plan-feature-comparison", "/pricing/pro-plan"],
  ),

  p(
    "/deals/founders-day",
    "Founders' Day",
    "Early-stage and growing teams interested in how the company marks its founding.",
    "Explains how any Founders' Day offer would be announced and confirmed, without promising one.",
    "Founders' Day is a possible occasion for an offer, not a standing promotion. If one is run, its terms appear on this page and are confirmed in writing before purchase.",
    ["Founder-Style Deals Can Overpromise", "Early-adopter pricing is sometimes advertised without saying what happens later. You should know how long a price holds and what changes after."],
    ["Clear Terms On Duration And Scope", "Any offer will state what is included, how long it applies and what happens at renewal. Plan changes are announced in advance, with price changes applying from the next billing period."],
    [
      ["Start Small", "Begin with Beginner while the team is small."],
      ["Grow The Register", "Add assets as you buy them."],
      ["Add Roles Later", "Invite colleagues as the team grows."],
      ["Keep Exports Current", "Export regularly so your data remains portable."]
    ],
    [["Begin Free", "Sign up without a card."], ["Review Plans As You Grow", "Compare Pro and Premium."], ["Ask About Terms", "Request any offer in writing."]],
    ["You know what a price covers and for how long.", "Growth does not force an immediate switch.", "Data can be exported at any time."],
    [["Is There A Founders' Day Offer?", "None is promised. If announced, it is on this page and confirmed in writing."], ["Do Prices Change After A Year?", "Plan price changes take effect from the next billing period with advance notice."], ["Where Do I Ask?", "Email contact@themagictracker.com or use the sales page."]],
    ["/pricing/free-plan", "/pricing/pro-plan", "/signup", "/contact/contact-sales", "/pricing/monthly-vs-yearly-billing"],
  ),

  p(
    "/deals/flash-sale",
    "Flash Sale",
    "Buyers who want to know how short-notice offers are communicated.",
    "Explains how a short-notice offer would be announced and why it is still confirmed in writing before purchase.",
    "A flash sale is an offer with a short window. If we run one, it is posted here with the dates, and the window never replaces written confirmation of terms.",
    ["Short Windows Push Hasty Decisions", "A deadline can make people skip checking fit or terms. Tools for tracking assets are kept for years, so a few extra days of checking are worth it."],
    ["Be Ready Before It Appears", "Decide in advance which plan you need and test on Beginner, so a short window is just a date, not a deadline for thinking. Ask sales for written terms whenever you are interested."],
    [
      ["Pre-Test The Product", "Use Beginner on a sample of assets."],
      ["Know Your Limits", "Check plan limits against your real counts."],
      ["Pick A Billing Cycle", "Decide between monthly and yearly in advance."],
      ["Prepare Import Files", "Have spreadsheets ready."]
    ],
    [["Decide Your Plan", "Use the compare page."], ["Check This Page", "See whether a campaign is running."], ["Confirm In Writing", "Ask sales to email the terms."]],
    ["Decisions are not made under pressure.", "Terms are clear.", "You can always buy at published prices instead."],
    [["Is A Flash Sale Running?", "If so, it is shown here with dates. Otherwise there is none."], ["Do I Lose Out If I Miss It?", "You can still buy at the published plan prices."], ["How Is It Confirmed?", "In writing from sales before purchase."]],
    ["/pricing/plan-feature-comparison", "/pricing/plan-limits-and-quotas-explained", "/pricing/monthly-vs-yearly-billing", "/contact/contact-sales", "/pricing/free-plan"],
  ),

  p(
    "/deals/lifetime-deal",
    "Lifetime Deal",
    "Buyers asking whether a one-off, lifetime purchase exists for The Magic Tracker.",
    "Explains that no lifetime deal is promised and what would be written out if one were ever offered.",
    "Lifetime deals raise reasonable questions about what lifetime means. No such deal is promised here, and if one is ever offered the conditions are written out before purchase.",
    ["Lifetime Is A Loose Word", "It can mean the life of the product, the life of the company or a fixed number of years. Without written terms, you cannot judge the value."],
    ["Conditions In Writing First", "If a lifetime offer is ever made, what is included, support terms and eligibility would be written out before purchase. Until then, the published plans, with monthly or yearly billing, are what is available."],
    [
      ["Start On Beginner", "Free, no credit card, no commitment."],
      ["Export Your Data", "Keep CSV or Excel copies as a standard habit."],
      ["Compare Billing Cycles", "See how yearly billing differs from monthly."],
      ["Review Plan Limits", "Understand what each plan includes."]
    ],
    [["Check The Pricing Page", "See what is on sale today."], ["Ask Sales", "Ask whether any one-off option exists."], ["Read The Written Terms", "Decide only once they are in your inbox."]],
    ["You are never asked to guess the terms.", "Beginner remains free today.", "Your data stays exportable."],
    [["Does A Lifetime Deal Exist?", "Not at present. If one is offered, it will be described here."], ["What Would Be Written Out?", "What is included, support terms and eligibility, before you buy."], ["Where Can I Ask?", "Use the sales page or contact@themagictracker.com."]],
    ["/pricing", "/pricing/monthly-vs-yearly-billing", "/pricing/plan-feature-comparison", "/contact/contact-sales", "/pricing/free-plan"],
  ),

  p(
    "/deals/startup-and-small-business-offers",
    "Startup & Small Business Offers",
    "Founders, owner-managers and small teams with a modest number of assets.",
    "Helps small organizations start with the free Beginner plan and ask about any suitable offer.",
    "Small teams tend to have no spare time and no spare budget, so a tool has to be simple and affordable. Beginner is free today, and if a small-business offer is available it is confirmed in writing.",
    ["Small Teams Track On Memory", "A handful of laptops and tools seems easy to remember until someone leaves or something goes missing. Spreadsheets are fine until they are out of date."],
    ["Begin Simply", "Set up the register, label the main items and allocate them to people. You can move to Pro or Premium later as the number of assets and users grows."],
    [
      ["Quick Register", "Add the equipment you own, by import or by hand."],
      ["Staff Allocations", "Record who holds what."],
      ["Simple Reports", "Schedule a monthly summary."],
      ["Mobile Scanning", "Scan items from a phone."]
    ],
    [["Sign Up Free", "Beginner needs no credit card."], ["Add Your Assets", "Import a sheet or add items."], ["Upgrade If Needed", "Move up when limits are reached."]],
    ["No cost to start.", "Setup takes little time.", "You can scale the plan with the team."],
    [["Is There A Small Business Discount?", "None is promised. Ask sales; any offer is confirmed in writing."], ["What Are The Free Plan Limits?", "See the limits page for current figures."], ["Can I Downgrade Later?", "Yes, you can upgrade or downgrade at any time."]],
    ["/signup", "/pricing/free-plan", "/pricing/plan-limits-and-quotas-explained", "/contact/contact-sales", "/get-the-android-field-app"],
  ),

  p(
    "/deals/world-productivity-day",
    "World Productivity Day",
    "Team leads interested in saving time spent searching for equipment and chasing records.",
    "Explains how asset tracking reduces time wasted on equipment questions, and how any related offer is confirmed.",
    "Productivity is often lost in small searches, such as finding a charger, a key or a log of last service. If a World Productivity Day offer runs, it is described here and confirmed in writing.",
    ["Small Searches Add Up", "Each question about where something is or who last serviced it takes a few minutes. Across a team and a year, the time is substantial."],
    ["Make Answers Findable", "Give each asset a record with its location, owner and history, and a label that opens it. Reports then answer routine questions without anyone being asked."],
    [
      ["QR Lookup", "Scan a label to open the asset record."],
      ["Scheduled Reports", "Send recurring PDFs or Excel files automatically."],
      ["Role-Based Views", "Show each person only what is relevant."],
      ["REST API", "Connect records to other internal tools."]
    ],
    [["Pick A Time Sink", "Choose the most common question."], ["Record The Answer", "Add the data to the register."], ["Automate The Report", "Schedule it to be sent."]],
    ["Less time interrupting colleagues.", "Answers are consistent.", "Routine reports send themselves."],
    [["Is There A Productivity Offer?", "Only if announced on this page; terms are confirmed in writing."], ["Is There An API?", "Yes, a REST API is available."], ["How Do I Ask?", "Contact sales or email contact@themagictracker.com."]],
    ["/analytics", "/features", "/platform", "/contact/contact-sales", "/resources"],
  ),

  p(
    "/deals/halloween-offers",
    "Halloween Offers",
    "Teams with seasonal stock, event kit or decorations to track.",
    "Explains how seasonal equipment can be tracked through a busy period and how any Halloween offer is confirmed.",
    "Seasonal events bring out equipment that spends most of the year in storage. If a Halloween offer runs, it is posted here and confirmed in writing before purchase.",
    ["Seasonal Kit Is Hard To Account For", "Lighting, props and displays are boxed and stored with only a rough list. Next year, nobody knows what survived."],
    ["Record The Kit As It Goes In And Out", "Scan items when they leave storage and again when they return, noting condition. The record becomes next year's starting list."],
    [
      ["Label Boxes", "Attach QR labels to storage containers."],
      ["Check-Out And Return", "Allocate items to an event and scan them back."],
      ["Condition Notes", "Record damage and repair needs."],
      ["Replacement Planning", "Review which items need replacing."]
    ],
    [["List The Kit", "Add items and storage locations."], ["Allocate To The Event", "Record who takes what."], ["Scan Back In", "Review what returned."]],
    ["Stored equipment is accounted for.", "Damage is noted while fresh.", "Next year's setup starts from a list."],
    [["Is There A Halloween Sale?", "None is promised. Any offer is described here and confirmed in writing."], ["Can I Label Boxes As Well As Items?", "Yes, QR labels can be attached to what you choose to track."], ["How Do I Ask About Offers?", "Use the sales page."]],
    ["/get-the-android-field-app", "/features", "/platform", "/contact/contact-sales", "/pricing/free-plan"],
  ),

  p(
    "/deals/secret-deal",
    "Secret Deal",
    "Buyers who have heard about, or are wondering about, a private or invitation-only offer.",
    "Explains that no secret offer is promised and that any private terms are written out before purchase.",
    "Some offers are shared privately, for example with a particular group. This page makes no promise of one, and if you are offered private terms they are written out before you buy.",
    ["Private Offers Can Be Unclear", "Hearing about an offer second-hand leaves questions about who qualifies, what is included and how long it lasts. Verbal terms are easy to misremember."],
    ["Ask And Get It In Writing", "If an offer exists for you, sales will state eligibility, inclusions and support terms by email. If none exists, the published plans on the pricing page apply."],
    [
      ["Start Free", "Use Beginner while you wait for terms."],
      ["Import Your Data", "Prepare spreadsheets so you can start right away."],
      ["Compare Plans", "Be ready with your preferred plan."],
      ["Check Billing Options", "Decide between monthly and yearly."]
    ],
    [["Contact Sales", "Ask whether any private terms apply."], ["Read The Email", "Check eligibility and inclusions."], ["Decide In Your Own Time", "Buy only when you are satisfied."]],
    ["Terms are never verbal only.", "You can start free in the meantime.", "Published plans always remain the fallback."],
    [["Is There A Secret Deal?", "None is promised. Any private terms are confirmed in writing before purchase."], ["Who Is Eligible?", "That is set out in the written terms, if there are any."], ["How Do I Ask?", "Email contact@themagictracker.com or use the sales page."]],
    ["/contact/contact-sales", "/pricing", "/pricing/free-plan", "/pricing/custom-plans-for-larger-organizations", "/contact"],
  ),
];
