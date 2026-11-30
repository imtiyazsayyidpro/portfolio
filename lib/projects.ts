/**
 * Projects shown on /work. Each one gets a card on /work and, when it's
 * public, its own walkthrough page at /work/<slug>. A private project shows
 * a card that says what we built but has no screens.
 *
 * Screenshots live in public/work/<slug>/ and are real screens of the
 * product, set up with dummy data.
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
  story?: { before: string; built: string; after: string };
  parts?: { title: string; body: string }[];
  demoUrl?: string;
  chapters?: Chapter[];
};

const W = 1495;
const H = 812;
const dash = "tktfox dashboard";
const site = "Olive Grove Theatre · booking website";

const shot = (file: string, alt: string, caption: string, bar = dash, width = W, height = H): Shot => ({
  src: `/work/tktfox/${file}`,
  alt,
  caption,
  width,
  height,
  bar,
});

export const projects: Project[] = [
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
    lead:
      "Event organisers wanted ticketing under their own name, from the first seat picked to the last guest through the door. tktfox gives each organiser a dashboard, a booking website in their brand and a door-scanner app, all working from the same live data.",
    facts: [
      { label: "Client", value: "Event organisers; first client a theatre in the Middle East" },
      { label: "What we built", value: "Organiser dashboard, booking website, door-scanner app" },
      { label: "Highlight", value: "No seat is ever sold twice, even under heavy load" },
    ],
    story: {
      before:
        "Event organisers wanted ticketing under their own brand, covering everything from picking a seat to getting through the door.",
      built:
        "One white-label platform with three parts: an organiser dashboard, a mobile-friendly booking website where customers pick their own seats live, and a door-scanner app.",
      after:
        "A theatre in the Middle East now runs its box office and door entry on it. Seats are held while someone pays and released if they don't, so no seat is ever sold twice.",
    },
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
