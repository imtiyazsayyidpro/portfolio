/**
 * Projects shown on /work. Each one gets a card on /work and, when it's
 * public, its own walkthrough page at /work/<slug>. A private project shows
 * a card that says what we built but has no screens.
 *
 * Screenshots live in public/work/<slug>/ and are real screens of the
 * product: set up with dummy data (tktfox), or a live client system with
 * every client detail blurred before capture (Mynt).
 */
export type Shot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Shown in the fake browser bar above the screenshot. */
  bar: string;
  /** A recreation filled with made-up data; labelled on screen. */
  sample?: boolean;
};

export type Chapter = {
  /** Short name for the step's tab. */
  label: string;
  title: string;
  intro: string;
  shots: Shot[];
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** Who it was for, without naming a private client. */
  client: string;
  /** One or two sentences for the card. */
  summary: string;
  tags: string[];
  visibility: "public" | "private";
  cover?: Shot;
  /** Detail page only. */
  lead?: string;
  facts?: { label: string; value: string }[];
  parts?: { title: string; body: string }[];
  demoUrl?: string;
  /** One line above the walkthrough saying where the screens come from. */
  dataNote?: string;
  chapters?: Chapter[];
};

const W = 1495;
const H = 812;

/** A screenshot helper for one project's folder and default browser-bar label. */
const shotsFor =
  (slug: string, defaultBar: string) =>
  (file: string, alt: string, caption: string, bar = defaultBar, width = W, height = H): Shot => ({
    src: `/work/${slug}/${file}`,
    alt,
    caption,
    width,
    height,
    bar,
  });

const dash = "tktfox dashboard";
const site = "Olive Grove Theatre · booking website";
const shot = shotsFor("tktfox", dash);
const mynt = shotsFor("mynt", "Mynt ERP");
const aliffShot = shotsFor("aliff", "Aliff CRM");
/** Aliff CRM screens are recreations with sample data, so each is labelled. */
const aliff = (file: string, alt: string, caption: string): Shot => ({
  ...aliffShot(file, alt, caption),
  sample: true,
});
const bedrock = shotsFor("01bedrock", "01bedrock.com");
const cms = "01 Bedrock CMS";
const BW = 1421;
const BH = 772;
const wadia = shotsFor("wadia", "wadiapropertyconsultancy.in");
const WW = 1421;
const WH = 772;
const aarfa = shotsFor("aarfa", "aarfacouture.com");
const AW = 1421;
const AH = 772;
const eyewrist = shotsFor("eyewrist", "eyewrist.in");
const EW = 1421;
const EH = 772;
const arc = shotsFor("arc", "arc-one.in");
const ARW = 1460;
const ARH = 793;
const aliffWeb = (file: string, alt: string, caption: string) =>
  aliffShot(file, alt, caption, "aliff.in", 1444, 784);

export const projects: Project[] = [
  {
    slug: "01bedrock",
    name: "01 Bedrock",
    category: "Consultancy website & CMS",
    client: "A data, finance and automation consultancy",
    summary:
      "A website for a consultancy that turns fragmented data and manual processes into decisions, with a CMS where the team publishes insights, manages testimonials and reads enquiries.",
    tags: ["Website", "CMS", "Insights", "Testimonials", "Enquiries inbox"],
    visibility: "public",
    cover: bedrock("site-home.jpg", "01 Bedrock home page with the headline Growth hides inefficiency. We find it.", "The home page.", undefined, BW, BH),
    dataNote:
      "Website screens are the live public site. CMS screens are from the client's live system, with enquiry details, testimonial content and dates blurred.",
    lead:
      "01 Bedrock helps businesses improve profitability by turning fragmented data and manual processes into decisions. We built their website and a CMS behind it, so the team can publish insights, show or hide testimonials and read contact form enquiries. Website changes appear within a few seconds.",
    facts: [
      { label: "Client", value: "A data, finance and automation consultancy" },
      { label: "Built", value: "Website, plus a CMS for insights, testimonials and enquiries" },
      { label: "Result", value: "The team updates the site themselves; changes appear within a few seconds" },
    ],
    parts: [
      { title: "Website", body: "Home, about, services, work, insights and contact, written for business owners." },
      { title: "Insights & testimonials", body: "Published from the CMS, shown or hidden with a switch, in the order the team sets." },
      { title: "Enquiries", body: "Every contact form message is saved in the CMS as well as emailed to the inbox." },
    ],
    chapters: [
      {
        label: "Website",
        title: "The public site",
        intro: "The website explains what the consultancy does and leads visitors to bring them one problem.",
        shots: [
          bedrock("site-home.jpg", "Home page hero", "The home page.", undefined, BW, BH),
          bedrock("site-services.jpg", "Services page header with six service areas", "Six service areas, each with its own section.", undefined, BW, BH),
          bedrock("site-work.jpg", "Work page with labels for prior experience, engagements and prototypes", "Work, with every result labelled for what it is.", undefined, BW, BH),
          bedrock("site-insights.jpg", "Insights page with article cards", "Insights, published from the CMS.", undefined, BW, BH),
        ],
      },
      {
        label: "CMS",
        title: "The team runs it themselves",
        intro: "A small, focused CMS: a dashboard, insights, testimonials and an enquiries inbox.",
        shots: [
          bedrock("cms-dashboard.jpg", "CMS dashboard with insight and testimonial counts", "The dashboard: what's live, what's hidden, and quick links to add more.", cms, BW, BH),
          bedrock("cms-recent.jpg", "Latest enquiry and recently edited content, with details blurred", "The latest enquiry and everything recently edited, in one place.", cms, BW, BH),
          bedrock("cms-insights.jpg", "Insights list with live switches", "Insights, each shown or hidden on the website with a switch.", cms, BW, BH),
          bedrock("cms-testimonials.jpg", "Testimonials list with ordering and a page switch, quotes blurred", "Testimonials in website order, and a switch for the whole page.", cms, BW, BH),
          bedrock("cms-enquiries.jpg", "Enquiries inbox with all and unread tabs, details blurred", "Every contact form enquiry, with an unread filter.", cms, BW, BH),
        ],
      },
    ],
  },
  {
    slug: "aliff",
    name: "Aliff CRM",
    category: "CRM for a study-abroad franchise network",
    client: "Built for Aliff Overseas, a study-abroad company with franchises across India",
    summary:
      "One system for a franchise network: leads and follow-ups, university search, applications from shortlist to visa, targets for every franchise, and commissions.",
    tags: ["Lead pipeline", "Follow-ups", "University search", "Applications", "Franchise targets", "Analytics", "Mobile app"],
    visibility: "public",
    cover: aliff(
      "crm-home-targets.jpg",
      "Aliff CRM home screen with monthly targets for leads, counselling, applications and visas",
      "The home screen: this month's leads, counselling, applications and visas against target.",
    ),
    dataNote:
      "Sample data, not real: the CRM screens are recreated from the app's real interface and filled with made-up students, staff and numbers, as the client's live system isn't ours to show. The website screens are the live public site.",
    lead:
      "Aliff Overseas helps students study abroad through a growing franchise network. We built the CRM their counsellors, franchises, operations and accounts teams work in, from a student's first enquiry to their visa, along with a student app, a super admin and an AI connector.",
    facts: [
      { label: "Client", value: "Aliff Overseas, study abroad with franchises across India" },
      { label: "Built", value: "CRM, student app, super admin and an AI (MCP) connector" },
      { label: "Result", value: "Leads, students, applications and franchise targets run in one system across the network." },
    ],
    parts: [
      {
        title: "Leads and counselling",
        body: "Every lead staged from untouched to counselled, with follow-ups that surface the moment they're due or overdue.",
      },
      {
        title: "Universities and applications",
        body: "Search universities and courses by country, budget and intake, shortlist, and track each application to visa.",
      },
      {
        title: "Franchise network",
        body: "Targets per franchise, a hierarchy from master to micro franchise, commissions, invoices and analytics.",
      },
    ],
    chapters: [
      {
        label: "Targets",
        title: "Every franchise against its target",
        intro:
          "Managers open the CRM to this month's numbers: leads, home counselling, applications and visas, each against its target and pace, plus a comparison across franchises.",
        shots: [
          aliff("crm-home-targets.jpg", "Targets dashboard with four metric cards and two trend charts", "Each metric shows progress, pace and last month. Charts compare the trend and the franchises."),
          aliff("crm-analytics.jpg", "Analytics overview with KPI cards, lead funnel, admissions funnel and revenue split", "Leads, applications, offers, deposits, visas and revenue, with the funnels behind them."),
        ],
      },
      {
        label: "Leads",
        title: "No lead slips through",
        intro:
          "Leads move through stages from untouched to counselled. Each counsellor sees today's follow-ups, what's overdue, and the students waiting on a deposit or an offer.",
        shots: [
          aliff("crm-home-follow-ups.jpg", "Follow-ups dashboard with today's leads, overdue follow-ups and post-counselling queues", "Today's new leads and follow-ups, what's overdue, and post-counselling queues."),
          aliff("crm-leads.jpg", "Lead list with stage badges, source, next follow-up and day gap", "Every lead with its stage, source, next follow-up and how long since anyone spoke to them."),
          aliff("crm-lead-details.jpg", "A lead's follow-up history as a timeline", "Each lead's full history: stage changes, remarks and the next follow-up."),
        ],
      },
      {
        label: "Applications",
        title: "From shortlist to visa",
        intro:
          "Counsellors search universities and courses with the student, shortlist them, and track every application through offer, deposit and visa.",
        shots: [
          aliff("crm-university-search.jpg", "University search with filters and course cards showing rankings, fees and intakes", "Search by course, country, budget and intake. Cards show rankings, fees and intakes."),
          aliff("crm-student-applications.jpg", "A student's applications with status and a progress tracker", "A student's applications in priority order, each with its status, and progress to visa."),
        ],
      },
      {
        label: "Website",
        title: "Where students start",
        intro:
          "Students and franchise partners find Aliff on the public website, search universities and courses, and book counselling.",
        shots: [
          aliffWeb("web-home.jpg", "Aliff website home page with university and course search", "The home page, with university and course search front and centre."),
          aliffWeb("web-university.jpg", "University page for the University of Galway", "University pages with courses, rankings and a counselling call to action."),
          aliffWeb("web-country.jpg", "Study in Ireland country page", "Country guides with universities, fees and post-study work rules."),
          aliffWeb("web-franchise.jpg", "Franchise partner page with a sign-up form", "A page for franchise partners to join the network."),
        ],
      },
    ],
  },
  {
    slug: "tktfox",
    name: "tktfox",
    category: "Event ticketing platform",
    client: "Built for event organisers; first used by a theatre in the Middle East",
    summary:
      "A white-label ticketing platform: an organiser dashboard, a branded booking website with live seat maps, and a door-scanner app.",
    tags: ["Seat maps", "Box office", "Online booking", "Door scanning", "Promo codes", "Multi-currency"],
    visibility: "public",
    cover: shot(
      "cover.jpg",
      "A theatre's own booking website, powered by tktfox, with a jazz night as the featured event",
      "The organiser's own booking website, branded and filled in automatically from the dashboard.",
      site,
    ),
    dataNote:
      "Real screens from the live product, set up for a made-up venue. All names and numbers are dummy data.",
    lead:
      "Event organisers wanted ticketing under their own name, from the first seat picked to the last guest through the door. tktfox gives each organiser a dashboard, a booking website in their brand and a door-scanner app, all working from the same live data.",
    facts: [
      { label: "Client", value: "Event organisers; first client a theatre in the Middle East" },
      { label: "Built", value: "Organiser dashboard, booking website, door-scanner app" },
      { label: "Result", value: "The theatre runs its box office and door entry on it, and no seat is ever sold twice." },
    ],
    parts: [
      {
        title: "Organiser dashboard",
        body: "Venues, seat maps, events, box office sales, bookings, promo codes, partners, team roles.",
      },
      {
        title: "Booking website",
        body: "The organiser's own site, in their colours, with live seat maps and a quick checkout. No account needed.",
      },
      {
        title: "Door scanner",
        body: "Scan one QR code per booking at the door from any phone. Nothing to install.",
      },
    ],
    chapters: [
      {
        label: "Set up",
        title: "Set up in four steps",
        intro:
          "A new organiser names their brand, uploads a logo, picks where they sell and how people reach them. A live preview builds their dashboard as they type.",
        shots: [
          shot("onboarding-logo.jpg", "Onboarding step one with a logo uploaded and colours pulled from it", "Upload a logo and tktfox pulls its colours, re-theming the live preview on the spot.", dash, 1456, 838),
          shot("onboarding-where.jpg", "Onboarding step two with the United Arab Emirates and two cities picked", "Pick a country and its currency, time zone, languages and phone code fill themselves in.", dash, 1456, 838),
          shot("onboarding-summary.jpg", "Onboarding summary before finishing", "One last look before it's live. Everything can be changed later."),
          shot("home-checklist.jpg", "Dashboard home with a get-ready-to-sell checklist", "The dashboard opens with a short checklist of what's left before tickets can go on sale."),
        ],
      },
      {
        label: "Seat maps",
        title: "Draw the room",
        intro:
          "Add the venue once, then draw its seat map like in a design tool. One drag lays out a block of rows; seat types like Premium are painted on.",
        shots: [
          shot("seat-layout-draw.jpg", "Seat map editor with a block of rows drawn below the stage", "One drag draws a whole section: rows lettered A to L (skipping I, like real theatres), seats numbered both sides."),
          shot("seat-layout-types.jpg", "Seat map with the front two rows painted as Premium", "Paint whole rows as a seat type. The totals update as you go."),
          shot("venues.jpg", "Venues page with one venue added", "Venues are saved once and reused for every show."),
        ],
      },
      {
        label: "Create an event",
        title: "Create an event",
        intro:
          "A six-step wizard covers what it is, artwork, showtimes and prices, details, partners and a final review. Reserved and open seating can sit side by side.",
        shots: [
          shot("event-what.jpg", "Event wizard step one with the event type and name filled in", "Start with what it is and what it's called."),
          shot("event-crop.jpg", "Image cropper framing a poster", "Upload one photo and crop it for the poster, banner and page header."),
          shot("event-pricing.jpg", "Showtime with a seat layout and prices per seat type", "Pick a seat layout and price each seat type. Seats come straight from the map."),
          shot("event-showtimes.jpg", "Two showtimes, one with reserved seats and one with open seating", "Different shows can use reserved seats or open seating with ticket types."),
          shot("event-review.jpg", "Review step showing everything is ready to go on sale", "A last check, then publish."),
        ],
      },
      {
        label: "Go live",
        title: "Live everywhere at once",
        intro:
          "Publishing puts the event on sale in the dashboard and on the organiser's own website, in their brand, with no extra setup.",
        shots: [
          shot("event-on-sale.jpg", "Event overview showing it on sale with capacity per show", "The event's own page: next show, revenue and seats sold per show."),
          shot("cover.jpg", "The organiser's booking website featuring the new event", "The booking website restyles itself in the organiser's logo and colour.", site),
          shot("website-event.jpg", "Public event page with details and a tickets panel", "The public event page: artwork, details, sponsors, venue and a tickets panel.", site),
        ],
      },
      {
        label: "Sell tickets",
        title: "Sell at the counter and online",
        intro:
          "Box office staff and online buyers pick from the same live seat map. Seats are held while someone pays, so the same seat can never be sold twice.",
        shots: [
          shot("box-office-seats.jpg", "Box office seat map with three seats picked", "At the box office: pick seats on the map. They're held for 20 minutes while the customer pays."),
          shot("box-office-payment.jpg", "Box office payment step with cash selected", "Take cash, card, transfer or give a complimentary ticket. Quick cash buttons work out change."),
          shot("box-office-sold.jpg", "Sale confirmed with a booking code and QR code", "One booking code and one QR code admit the whole group. Print small tickets or an A4 PDF."),
          shot("website-seat-map.jpg", "Website seat map with the box office seats greyed out", "Online, those three seats are already taken. Buyers pick from what's really left.", site),
          shot("website-checkout.jpg", "Website checkout with buyer details and order summary", "A short checkout: name, email and phone. No account needed, and seats are held while they pay.", site),
        ],
      },
      {
        label: "Run the show",
        title: "Run the show",
        intro:
          "Every booking lands in one list, with promo codes, partners and team roles alongside.",
        shots: [
          shot("bookings.jpg", "Bookings list with two paid bookings and totals by payment type", "Every order in one place, with totals by payment type and filters for anything that needs attention."),
          shot("booking-detail.jpg", "Booking detail with customer, event and tickets", "Open a booking to change seats, resend tickets or cancel."),
          shot("promo.jpg", "Promo code detail with a shareable link", "Promo codes come with a link that applies the discount automatically."),
          shot("roles.jpg", "Roles page with box office, super admin and door staff", "Give staff only what they need: box office, door staff or full access."),
          shot("home-revenue.jpg", "Dashboard home with revenue and tickets sold this week", "The home screen keeps the week's revenue and ticket sales in view."),
        ],
      },
    ],
  },
  {
    slug: "mynt",
    name: "Mynt ERP",
    category: "Operations system for a furniture maker",
    client: "Built for a modular kitchen and furniture maker in Mumbai",
    summary:
      "One system for the whole order journey: enquiries, site visits, designs, quotations, invoices and payments, factory work and dispatch, with each role seeing its own part.",
    tags: ["Enquiries", "Site visits", "Quotations", "Invoices & payments", "Factory orders", "Role-based access", "Analytics"],
    visibility: "public",
    cover: mynt(
      "guide-b2c.jpg",
      "Mynt ERP's enquiry-to-order flow for home customers, in five phases with the roles responsible for each",
      "The enquiry-to-order flow for home customers, phase by phase, with who owns each step.",
    ),
    dataNote:
      "Real screens from the system the client uses every day. Customer names, contact details, amounts and dates are blurred to keep their data private.",
    lead:
      "Mynt ERP runs a modular kitchen and furniture maker's whole order journey in one place, from the first enquiry to the finished, paid-for job. Designers, accounts, operations managers, the factory team and carpenters each see and do their own part.",
    facts: [
      { label: "Client", value: "A modular kitchen and furniture maker in Mumbai" },
      { label: "Built", value: "A custom ERP with role-based access and live analytics" },
      { label: "Result", value: "Every enquiry is tracked in one place by the whole team, from designers to the factory floor." },
    ],
    parts: [
      {
        title: "Enquiry to order",
        body: "Customers, follow-ups, site visits, designs and quotations, all on the enquiry they belong to.",
      },
      {
        title: "Money in",
        body: "Invoices, every payment by mode, and live balances. The first payment turns an enquiry into an order.",
      },
      {
        title: "Factory to completion",
        body: "Production designs, BOM, factory and purchase orders, dispatch and sign-off.",
      },
    ],
    chapters: [
      {
        label: "The process",
        title: "Built around how they work",
        intro:
          "Home customers, businesses and builders each follow a different path. We mapped all three, phase by phase, with the role that owns every step, and built the system to follow them.",
        shots: [
          mynt("guide-b2c.jpg", "The home-customer flow in five phases", "Home customers: sales and design, billing, site work, factory, completion. Each phase names the roles who own it."),
          mynt("guide-b2c-gates.jpg", "Stage gates, role ownership and key rules for the home-customer flow", "Four stage gates every enquiry clears, who owns what, and the rules the system enforces."),
          mynt("guide-b2b.jpg", "The business-customer flow in five phases", "Business customers are factory-led, and the bill of materials replaces the quotation."),
          mynt("guide-builder.jpg", "The builder-project flow in five phases", "Builder projects are priced from their order items, with no quotation step."),
        ],
      },
      {
        label: "Enquiries",
        title: "Every enquiry, customer and teammate",
        intro:
          "Enquiries carry their status, designer, customer type and planned shipment date. Customers carry their source and how hot the lead is. Each teammate signs in with their own role.",
        shots: [
          mynt("enquiries.jpg", "Enquiries list with status, customer type and planned shipment", "Every enquiry with its stage, from order initiated to completed."),
          mynt("customers.jpg", "Customers list with type, source and lead priority", "Customers tagged by type, where they came from and lead priority."),
          mynt("users.jpg", "Team list with roles such as designer, accounts and factory operations manager", "Each person gets a role: designer, accounts, operations, factory or carpenter."),
        ],
      },
      {
        label: "One enquiry",
        title: "From site visit to finished job",
        intro:
          "Everything about an enquiry sits on one page, in tabs: details, site visits, designs, uploads, follow-ups, quotations and operations. Every change is logged.",
        shots: [
          mynt("enquiry-details.jpg", "An enquiry's details tab with status, designer and dates", "The enquiry at a glance: status, customer type, designer, dates and who completed it."),
          mynt("enquiry-site-visit.jpg", "Site visits tab with one visit marked visited", "Site visits with date, time and outcome."),
          mynt("enquiry-designs.jpg", "Designs tab with an uploaded design", "Designs uploaded and shared with the customer."),
          mynt("enquiry-quotations.jpg", "Quotations tab with an accepted quotation", "Quotations sent and accepted, on the same enquiry."),
          mynt("enquiry-operations.jpg", "Operation follow-ups tab with completed milestones", "Site and factory milestones tracked to done."),
          mynt("enquiry-activity.jpg", "Activity log for an enquiry, from creation to accepted quotation", "The full history: who did what, and when, from the first entry onwards."),
        ],
      },
      {
        label: "Payments",
        title: "Invoices and every payment",
        intro:
          "Accounts raises the invoice, records each payment as it comes in, and sees what's still due. Invoices go to the customer by email or are marked as shared by hand.",
        shots: [
          mynt("invoices.jpg", "Invoices list with amount, balance and sent status", "Every invoice with its amount, balance and whether it's been sent."),
          mynt("invoice-detail.jpg", "One invoice with amount, paid and remaining", "Amount, paid and remaining on one invoice, with the PDF attached."),
          mynt("transactions.jpg", "Transactions list with payment modes", "Each payment recorded against its invoice: bank transfer, UPI, cheque or cash."),
        ],
      },
      {
        label: "Dashboard",
        title: "The whole business at a glance",
        intro:
          "The home screen answers the owner's questions: how many leads convert, what's stuck, what ships soon, what's unpaid, and where the work is.",
        shots: [
          mynt("home-overview.jpg", "Dashboard alerts for lead conversion, stuck orders and upcoming shipments", "Lead conversion, orders stuck for a week, and shipments due in 7, 14 and 30 days."),
          mynt("home-financials.jpg", "Invoice status summary and revenue chart", "Unpaid, part-paid and paid invoices, revenue by month and payment modes."),
          mynt("home-pipeline.jpg", "Lead pipeline funnel by stage", "How many enquiries sit at each stage of the sales process."),
          mynt("home-operations.jpg", "Factory pipeline, site visit outcomes and designer workload", "Factory work in progress, site visit outcomes and each designer's workload."),
          mynt("home-growth.jpg", "New customers by month and orders by customer type", "New customers by month, and orders split by home, business and builder."),
        ],
      },
    ],
  },
  {
    slug: "arc",
    name: "Arc I",
    category: "Real estate project website",
    client: "Built for Arc Habitat, a Mumbai developer, for its Arc I project in Malad",
    summary:
      "A one-page website for a residential project: the building, its location and amenities, floor plans and construction updates, with every enquiry captured.",
    tags: ["Project website", "Enquiry capture", "Gated floor plans", "Brochure download", "Construction updates"],
    visibility: "public",
    cover: arc("home.jpg", "Arc I website home page with the building at dusk", "The home page opens on the building itself.", undefined, ARW, ARH),
    dataNote: "Screenshots of the live public website.",
    lead:
      "Arc I is a residential redevelopment in Malad, Mumbai. We built its website: one page that walks a buyer through the project, the neighbourhood, the amenities and the floor plans, and turns their interest into an enquiry the team can follow up.",
    facts: [
      { label: "Client", value: "Arc Habitat, a real estate developer in Mumbai" },
      { label: "Built", value: "A project website with enquiry forms, gated floor plans and brochure downloads" },
      { label: "Result", value: "Every enquiry, floor plan and brochure request reaches the sales team by email." },
    ],
    parts: [
      {
        title: "The project",
        body: "The building, its history, the location with walking times to schools, hospitals and transport, and amenities.",
      },
      {
        title: "Leads first",
        body: "Floor plans and the brochure unlock after a short form, so every download is a lead. WhatsApp and an Enquire button are always in reach.",
      },
      {
        title: "Progress",
        body: "Construction updates, from demolition to excavation, so buyers can watch the project move.",
      },
    ],
    chapters: [
      {
        label: "The project",
        title: "Everything a buyer asks, on one page",
        intro: "The page answers a buyer's questions in the order they ask them: what it is, where it is, and what comes with it.",
        shots: [
          arc("home.jpg", "Home page with the building at dusk", "The home page opens on the building itself.", undefined, ARW, ARH),
          arc("about.jpg", "About section with an interior and exterior render", "Why Arc I: community, convenience and a quiet lane in a busy market.", undefined, ARW, ARH),
          arc("location.jpg", "Location section with walking times and a map", "Walking times to schools, hospitals, temples and transport, beside a live map.", undefined, ARW, ARH),
          arc("amenities.jpg", "Amenities section with the gym and terrace garden", "Amenities, each with its own render.", undefined, ARW, ARH),
        ],
      },
      {
        label: "Enquiries",
        title: "Interest becomes a lead",
        intro: "Floor plans unlock after a short form, and construction updates give buyers a reason to come back.",
        shots: [
          arc("floor-plans.jpg", "Floor plans section behind a Fill Form to Download prompt", "Floor plans unlock after a short form, so every download is a lead.", undefined, ARW, ARH),
          arc("updates.jpg", "Project updates from demolition to excavation, above a contact form", "Construction updates, then a contact form that emails the sales team.", undefined, ARW, ARH),
        ],
      },
    ],
  },
  {
    slug: "wadia",
    name: "Wadia Property Consultancy",
    category: "Property listings website",
    client: "A MahaRERA-registered property consultancy in Mumbai",
    summary:
      "A property website where buyers and tenants browse verified listings by city and type, and owners can ask to list their property. Listings are run from a custom CMS.",
    tags: ["Property listings", "City & type filters", "Sell / lease requests", "WhatsApp enquiries", "CMS"],
    visibility: "public",
    cover: wadia("home.jpg", "Wadia Property Consultancy home page with a house at dusk and the headline The right address changes everything", "The home page: browse properties or list your own.", undefined, WW, WH),
    dataNote: "Screenshots of the live public website. We also built the CMS behind it, which isn't shown here.",
    lead:
      "Wadia Property Consultancy sells, leases and rents residential, commercial and land properties across Mumbai and beyond. We built their website so buyers and tenants can browse listings by city, type and size, and owners can send their property in for a sale or lease. Behind it is a CMS where the team manages listings, cities and localities, enquiries and sale requests.",
    facts: [
      { label: "Client", value: "A MahaRERA-registered property consultancy in Mumbai" },
      { label: "Built", value: "Listings website, plus a CMS for listings, enquiries and sale requests" },
      { label: "Result", value: "Listings across 15 locations, from Mumbai and Lonavala to Dubai, managed from their own admin" },
    ],
    parts: [
      { title: "Browse by city", body: "Visitors pick a city first, then filter by buy or rent, residential, commercial or plot, and size." },
      { title: "Sell with us", body: "Owners send their property details through a short form and see the steps from visit to closing." },
      { title: "CMS", body: "The team adds and updates listings, manages cities and localities, and reads enquiries and sale requests." },
    ],
    chapters: [
      {
        label: "Find a property",
        title: "From city to listing",
        intro: "Buyers start with what they want, pick a city, and narrow down to the right listing.",
        shots: [
          wadia("home.jpg", "Home page hero", "The home page goes straight to residential, commercial, plots and rentals.", undefined, WW, WH),
          wadia("categories.jpg", "Three category cards: residential, commercial and plot", "Every listing is visited and verified before it goes live.", undefined, WW, WH),
          wadia("listings.jpg", "Listings page filtered to Mumbai residential properties", "Listings filtered by city, buy or rent, type and size.", undefined, WW, WH),
          wadia("property.jpg", "A property detail page with type, size and an enquiry button", "Each property has its own page with the key facts and an enquiry button.", undefined, WW, WH),
        ],
      },
      {
        label: "List a property",
        title: "Owners list with them",
        intro: "Owners who want to sell or lease see how the process works and send their details in one form.",
        shots: [
          wadia("sell-process.jpg", "Six-step process for selling or leasing a property", "The process from first call to closing, step by step.", undefined, WW, WH),
          wadia("sell-form.jpg", "Sell or lease form with name, mobile, property type and listing type", "A short form that lands in the CMS as a sale request.", undefined, WW, WH),
        ],
      },
    ],
  },
  {
    slug: "aarfa",
    name: "Aarfa Couture",
    category: "Ethnic wear catalogue website",
    client: "An Indian ethnic wear label",
    summary:
      "A catalogue website for sarees, suits, lehengas and more, where shoppers browse by category and order on WhatsApp. Products are managed from a custom CMS.",
    tags: ["Product catalogue", "Categories & search", "WhatsApp ordering", "Size selection", "CMS"],
    visibility: "public",
    cover: aarfa("home.jpg", "Aarfa Couture home page with the headline Draped in heritage, tailored for today", "The home page, in the label's own maroon and gold.", undefined, AW, AH),
    dataNote: "Screenshots of the live public website. We also built the CMS behind it, which isn't shown here.",
    lead:
      "Aarfa Couture sells handpicked Indian ethnic wear. We built a catalogue website where shoppers browse by category, search the collection, pick a size and order directly on WhatsApp. Behind it is a CMS where the team adds products and reads enquiries.",
    facts: [
      { label: "Client", value: "An Indian ethnic wear label" },
      { label: "Built", value: "Catalogue website with WhatsApp ordering, plus a CMS for products and enquiries" },
      { label: "Result", value: "453 pieces across five categories, each one ready to order in a message" },
    ],
    parts: [
      { title: "Catalogue", body: "Sarees, sharara and plazo suits, anarkalis, coord sets and lehengas, with search and category filters." },
      { title: "Order on WhatsApp", body: "Shoppers pick a size and send the order on WhatsApp. No cart or checkout to get through." },
      { title: "CMS", body: "The team adds and edits products and reads enquiries from their own admin." },
    ],
    chapters: [
      {
        label: "Browse",
        title: "A shop window for the collection",
        intro: "The home page sets the tone and leads straight into the five categories and a featured edit.",
        shots: [
          aarfa("home.jpg", "Home page hero", "The home page, with the collection one click away.", undefined, AW, AH),
          aarfa("categories.jpg", "Five category tiles from sarees to lehenga cholis", "Five categories, each with its own page.", undefined, AW, AH),
          aarfa("featured.jpg", "Featured products with prices", "A featured edit, chosen by the team.", undefined, AW, AH),
        ],
      },
      {
        label: "Order",
        title: "From collection to WhatsApp",
        intro: "Shoppers filter or search the full collection, open a piece, pick a size and order in a message.",
        shots: [
          aarfa("collection.jpg", "Collection page with category filters and search", "The full collection with category filters and search.", undefined, AW, AH),
          aarfa("product.jpg", "Product page with price, size selector and Order on WhatsApp button", "Each piece shows its details, price and sizes, with one button to order on WhatsApp.", undefined, AW, AH),
        ],
      },
    ],
  },
  {
    slug: "eyewrist",
    name: "EyeWrist",
    category: "Watches & eyewear catalogue website",
    client: "A watches and eyewear retailer",
    summary:
      "A catalogue website for watches and eyewear, where shoppers browse the collection and reserve a piece on WhatsApp. Products are managed from a custom CMS.",
    tags: ["Product catalogue", "Categories & search", "WhatsApp ordering", "CMS"],
    visibility: "public",
    cover: eyewrist("home.jpg", "EyeWrist home page with the headline Time to see things differently", "The home page: dark, quiet and built around the product.", undefined, EW, EH),
    dataNote: "Screenshots of the live public website. We also built the CMS behind it, which isn't shown here.",
    lead:
      "EyeWrist sells premium watches and eyewear. We built a catalogue website where shoppers browse by category, search the collection and reserve a piece directly over WhatsApp. Behind it is a CMS where the team adds products and reads enquiries.",
    facts: [
      { label: "Client", value: "A watches and eyewear retailer" },
      { label: "Built", value: "Catalogue website with WhatsApp ordering, plus a CMS for products and enquiries" },
      { label: "Result", value: "257 pieces online, each one reserved in a message, with no cart or checkout" },
    ],
    parts: [
      { title: "Catalogue", body: "Watches and eyewear, with category filters, search and a featured edit on the home page." },
      { title: "Order on WhatsApp", body: "Every product page leads to a WhatsApp message, so a sale starts as a conversation." },
      { title: "CMS", body: "The team adds and edits products and reads enquiries from their own admin." },
    ],
    chapters: [
      {
        label: "Browse",
        title: "Made to feel like a boutique",
        intro: "The home page introduces the two categories and the featured pieces.",
        shots: [
          eyewrist("home.jpg", "Home page hero", "The home page.", undefined, EW, EH),
          eyewrist("categories.jpg", "Two category tiles: eyewear and watches", "Two categories, eyewear and watches.", undefined, EW, EH),
          eyewrist("featured.jpg", "Featured watches with prices", "Featured pieces with prices.", undefined, EW, EH),
        ],
      },
      {
        label: "Order",
        title: "From collection to WhatsApp",
        intro: "Shoppers filter or search the full collection and open a piece to see its details and price.",
        shots: [
          eyewrist("collection.jpg", "Collection page with category filters and search", "The full collection with filters and search.", undefined, EW, EH),
          eyewrist("product.jpg", "Product page with photo, price and description", "Each piece has its own page with photos, price and details.", undefined, EW, EH),
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
