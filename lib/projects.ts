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

export const projects: Project[] = [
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
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
