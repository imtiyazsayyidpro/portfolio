# Imtiyaz Sayyid — Website Content Brief

Content for the one-page consultancy site at **imtiyazsayyid.in**, matching the editorial Navy & Gold design in `imtiyaz-design-system.md` (live since November 2026).

---

## Build notes

- Single page, sections in the order below, with smooth scroll from nav links.
- Follow the design system: warm paper background, Newsreader for headings, Figtree for everything else, gold only where it means something.
- Voice: "we" across the site, except the About section, which is first person.
- Plain, simple language. The audience is non-technical business owners who want manual work taken off their plate. Sell outcomes (less chasing, fewer mistakes, knowing where things stand, time back), not technology. Avoid developer words like "code", "build", "ship", "platform", "stack" where an everyday word works. Sentence case everywhere.
- No client names anywhere. Each case study is described by business type only.
- Visuals are recreated screens built in code (HTML/CSS/SVG) with sample data and no client branding, and the page says so.
- Every "Book a call" / "Book a free call" button goes to the booking form at `/#enquiry` (no external calendar).
- Responsive from 375px phones to 1440px desktops, with no horizontal scrolling. Tap targets at least 44px. Visible keyboard focus. Respect reduced motion.

### Page story

| Section | Job | Ground |
|---------|-----|--------|
| Hero | The promise, then the proof (before-and-after slider) | Paper |
| Approach | The problem in the owner's words, and how we work | Paper |
| How we help | The services, core one first | Paper |
| About | The person behind the work | Paper |
| Contact | The next step | Night (the one dark section) |

---

## Page meta

- **Site URL:** https://imtiyazsayyid.in (no www). Canonical URL for the home page: https://imtiyazsayyid.in
- **Language:** en-IN (Open Graph locale en_IN)
- **Title:** Imtiyaz Sayyid — Business Automation & Custom Systems, Mumbai
- **Description (142 characters):** We automate the manual work in growing businesses: orders, follow-ups, payments and paperwork, in one system built around how your team works.
- **Tagline** (web app manifest): Business automation for growing businesses
- **Keywords:** business automation, workflow automation, custom software, custom business software, CRM, ERP, software consultant, small and mid-sized businesses, Mumbai, India
- **Link previews:** Open Graph and Twitter cards use the title, description and `app/opengraph-image.png`, with site name "Imtiyaz Sayyid" and type website.
- **Structured data:** ProfessionalService (business, Mumbai, Maharashtra, India; the six services from `lib/services.ts`), Person (Software Consultant, with the About photo as `image`) and WebSite, as JSON-LD. No reviews, ratings, prices or FAQs.

---

## 1. Navigation

- **Left:** Imtiyaz Sayyid (Newsreader wordmark)
- **Links:** Work · Services · About · Products. Work and Products are separate pages (`/work`, `/products`) and are underlined in gold while you're on them.
- **Button:** Book a call

---

## 2. Hero

Positioning (December 2026): problem first. We don't have client metrics, so the site leads with the visitor's problem and a free first call, not with what we build.

**Headline:** Tell us what's slowing your business down.

**Text:** We find where time, leads and payments are slipping, then fix it with the right tech: a system built around how your team works, an automation, or a better way to use the tools you already have.

**Buttons:** Book a free call (goes to the "Book your free call" form, `/#enquiry`) · See our work

**Under the buttons:** The first call is free. You speak with Imtiyaz directly.

**Visual: before-and-after slider.** The same five furniture orders twice. Drag to compare; it sweeps once when it first comes into view.

- **Before:** a spreadsheet called `Orders_FINAL_v3 (2).xlsx`, "Last edited by Ramesh, 3 days ago", with a messy formula in the formula bar. Rows include "teak dining tbl 6 seat · 84000 · 25k adv?? · polishing? · ask factory", a `#N/A`, a duplicate "Ananya R. · dining table (same?)", a `#REF!` and "pls dont delete". Sheet tabs: Orders_FINAL · Copy of Orders · Sheet3 · Factory (old).
- **After:** "Orders · 5 active · updated live from the factory", with the question "Which orders still have money pending?" answered "2 orders · ₹1,07,000 to collect". A table of customer, item, value, payment (₹59,000 due / Paid in full / ₹48,000 due / Quote sent / Paid in full) and production stage with progress. Footer: "1 duplicate merged · 1 broken formula removed".
- The numbers agree across both sides.

**Caption:** Drag to compare: the same five orders, as a spreadsheet and as a system. · Recreation with sample data.

---

## 3. Sound familiar? (`components/Problems.tsx`)

Page order (December 2026): Hero → Sound familiar? → Work teaser (proof) → How we work → What we build → About → FAQ → Contact. Problem, then proof, then process, then a short summary of services, then doubts answered just before the call to action.

**Heading:** Sound familiar?
**Text:** The problems people bring to a first call, and how we fix them.

Six cards, 3 across. Each: a wordless sketch on sand (shapes only, navy with one gold accent, nothing to read), the problem in one line (serif), the fix in a few words, and a link to a walkthrough.
1. Leads go cold before anyone calls back. / Every lead gets an owner and a reminder. → Aliff CRM
2. Payments get chased on WhatsApp. / See every payment due, in one place. → Mynt ERP
3. Orders live in Excel and someone's head. / Every order on one screen, start to finish. → Mynt ERP
4. Your numbers take three calls to find. / One live view of the numbers you run on. → Aliff CRM
5. The same details get typed again and again. / Enter it once, use it everywhere. → Mynt ERP
6. Customers call just to book. / Let them see what's free and book themselves. → tktfox

(We don't claim website results: building a site doesn't guarantee traffic.)

**One cited line underneath (industry context, never our results):** People at businesses of up to 250 staff spend about 17 hours a week on tasks that could be automated. Source: Zapier survey (zapier.com/blog/most-dreaded-tasks).

## 3b. How we work (`components/Approach.tsx`)

**Statement:** Problem first. Tech second. ("Tech second." in the lighter colour)

**Text:** Most software companies start with what they build. We start with what's going wrong in your business, and only then decide what to build, if anything.

**Four steps:**
1. **A free call about your problem.** You tell us what's slowing you down. We ask questions instead of pitching services.
2. **We see how the work really happens.** Who does what, where things get stuck, and what your team keeps doing by hand, before we suggest anything.
3. **We fix it with the right tech.** A system built around your team, an automation, or a better use of tools you already have. You see it working on your own data within weeks.
4. **We stay with you.** We train your team, fix issues quickly and keep improving things as your business grows.

**Only promise made:** the first call is free. No fixed-price, ownership or check-in promises (not committed to).

---

## 4. Work (`/work` and `/work/<slug>`)

Work lives on its own pages, built from `lib/projects.ts`. On the home page, between How we help and About, a short sand band points to it: "See what we've built.", one line about the tktfox walkthrough, the tktfox cover screen, and two links: "See the walkthrough" and "All work" (`see_work_click` with location `home_work` / `home_work_all`). It keeps `id="work"` so old `#work` links still land there.

**`/work`:** "What we've built, screen by screen." Real products, set up from scratch with dummy data so you can see exactly how they work. Where a client's system is private, we say what we built and leave the screens out.
- One card per project, in this order: 01 Bedrock, Aliff CRM, tktfox, Mynt ERP, Arc I, then Wadia Property Consultancy, Aarfa Couture, EyeWrist: cover screenshot, category, name, summary, who it was for (no private client names), feature tags, "See the full walkthrough". A project marked `visibility: "private"` gets a card with no screens and "Private client project. Ask us about it on a call."
- A "More walkthroughs are on the way" card with Book a call.

**`/work/mynt`:** Mynt ERP, built for a modular kitchen and furniture maker in Mumbai. These are screens from the client's live system, captured view-only (nothing was clicked that saves, sends or changes anything). Every customer name, phone, email, address, staff name, amount, date and note was blurred in the browser before capture, and the walkthrough says so.
- Intro: lead, three facts (client, built, result), cover = the B2C enquiry-to-order process guide.
- Three parts: Enquiry to order, Money in, Factory to completion.
- Five steps: The process (B2C, B2B and builder flows, stage gates) · Enquiries (enquiries, customers, team roles) · One enquiry (details, site visit, designs, quotations, operations, activity log) · Payments (invoices, one invoice, transactions) · Dashboard (alerts, financials, pipeline, operations, growth).
- Screens live in `public/work/mynt/`. The home-page teaser stays on tktfox, whose screens need no blurring.

**`/work/aliff`:** Aliff CRM, for Aliff Overseas (study abroad, franchise network). We no longer work with them and have no live access, so the CRM screens are recreations: static pages rebuilt from the current CRM code on GitLab (colours, fonts, layout, labels, stage names) and filled with dummy data, rendered with headless Chrome. The website screens are the live aliff.in. The data note says so. Chapters: Targets, Leads, Applications, Website.

**`/work/01bedrock`:** website plus CMS. CMS screens are from the client's live CMS, captured view-only with enquiry details, testimonial content and dates blurred.

**`/work/arc`:** Arc I, a one-page project website for Arc Habitat (live site; enquiry forms email the team, floor plans and brochure unlock after the form). No CMS.

**`/work/wadia`, `/work/aarfa`, `/work/eyewrist`:** website-only walkthroughs (live public sites). Each also had a CMS built, which is mentioned but not shown.

**`/work/tktfox`:** the first walkthrough.
- Intro: category, name, lead paragraph and three facts (client, built, result) on the left; the cover screenshot on the right.
- "What we built": organiser dashboard, booking website, door scanner, one line each.
- "See it step by step" (sand band): six steps as tabs (Set up · Seat maps · Create an event · Go live · Sell tickets · Run the show). Each step shows its title, a short intro and a slider of its screenshots with a caption, "Screen n of n", dots and arrows. Swipe on phones. At the last screen of a step the arrow names the next step and moves on to it. Real screens of the live product, set up for a made-up venue, Olive Grove Theatre, with dummy data:
  1. Set up in four steps (logo colours, countries, summary, checklist)
  2. Draw the room (seat map editor, seat types, venues)
  3. Create an event (wizard, image crop, pricing, showtimes, review)
  4. Live everywhere at once (event overview, branded booking website, event page)
  5. Sell at the counter and online (box office seats, payment, booking code; website seat map with those seats taken; checkout)
  6. Run the show (bookings, booking detail, promo codes, roles, revenue)
- Screenshots are captured at 1495px wide and shown at most 720px wide, so they stay sharp on retina screens. Clicking one opens it full size. They live in `public/work/tktfox/`.
- Closing navy band: "Want something like this for your business?" with Book a call.
- Facts used: white-label platform with an organiser dashboard, a mobile booking site with live seat picking, and a door-scanner app; first client a theatre in the Middle East; no seat is ever sold twice. Do not name the theatre unless the client agrees.

---

## 5. What we build

**Heading:** What we build
**Text:** Most clients start with one system that runs their day-to-day work.

Six items, 3 across, one line each (the `short` field in `lib/services.ts`; the longer `description` is used in the structured data). Custom business systems (gold rule) · Websites · E-commerce stores · Automation and AI · Connecting your tools · Ongoing support.

---

## 6. About

**Heading:** Hi, I'm Imtiyaz.

**Visual:** a portrait of Imtiyaz (`public/imtiyaz.jpg`, cropped to 4:5 from the original photo). He faces left, so the photo sits to the right of the text on desktop and he looks into the page; on phones it comes first, above the text. Alt text: "Imtiyaz Sayyid". The same image is the Person `image` in the structured data.

**Lead (serif):** For the past three years I've helped small and mid-sized businesses in lending, manufacturing, education, e-commerce, events and media replace manual work with systems their teams rely on every day.

**Text:**
I start by understanding how your business really runs: who does what, where things get stuck, and what your team keeps doing by hand. Then I turn that into something simple your people will actually use.

Based in Mumbai, I lead every project personally and bring in trusted specialists when the work needs it. You deal directly with me from the first call onwards, with no handoffs or middlemen.

---

## 6b. FAQ (`components/Faq.tsx`, also FAQPage structured data)

**Heading:** Questions people ask. **Text:** Something else on your mind? Ask us on the free call.

Plain language, no jargon, one or two sentences each, as a closed accordion:
- How much will it cost? It depends on what you need. After the free call, you'll get a clear price before any work starts.
- How long does it take? Most first versions are ready in a few weeks, and you see progress every week along the way.
- Do I need to understand tech? Not at all. You tell us how your business works. We take care of the tech and show your team how to use it.
- Do we have to stop using Excel or WhatsApp? No. We can work alongside the tools you already use, and connect them where it saves you time.
- Will my team actually use it? We build it around how your team already works and train them, so it feels familiar from day one.
- What happens after it's built? We stay with you: fixing issues, answering questions and improving things as your business grows.
- What if tech isn't the answer for us? Then we'll tell you on the first call. No hard sell.

## 7. Contact

On the navy (`night`) band.

**Heading:** Your first call is free.
**Text:** Tell us what's slowing your business down. If tech can fix it, we'll show you how, in plain words.

No buttons on the left: the booking form sits on the right. WhatsApp (pre-filled "Hi Imtiyaz, I came across your website. Here's what's slowing my business down: ") and email are offered as quiet links.

**Booking form ("Book your free call", `components/QuickEnquiry.tsx`, `#enquiry`):** the only way to book the free call (the Google Calendar link is gone, so every booking is on-site and trackable). Every "Book a free call" / "Book a call" button links here. Three steps, one per screen:
1. What should the call be about? Leads and follow-ups · Payments and invoices · Orders and day-to-day work · Seeing my numbers · Bookings and enquiries · Something else (tap moves on)
2. How big is your team? Just me · 2 to 10 people · 11 to 50 people · 51 to 200 people · 201 to 1,000 people · More than 1,000 (tap moves on; the upper sizes reassure larger companies)
3. Where should we call you? Your name · Phone number (+91) · Best time to call (optional: Morning, Afternoon, Evening) · "Request my free call"
Then: "Thanks, {first name}. It's noted. Imtiyaz will call you on +91 … to talk it through." and "Want to reach us faster? Message on WhatsApp".
Header: "Book your free call" and "Takes 20 seconds". Copy rule: never write "no pressure".

Requests go to `/api/enquiry` (`app/api/enquiry/route.ts`): saved to `data/leads.jsonl` on the server (git-ignored) and emailed to the site email when `RESEND_API_KEY` is set. Spam: a hidden honeypot field and 5 requests per address per 10 minutes. Fires `generate_lead` on success.

**How it works:** Tell us what it's about and where to call you. · Imtiyaz calls you and understands what's slowing you down. · You get a clear plan to fix it. Below: "Prefer to write? WhatsApp or {email}".

**What happens next:**
1. You book a short call.
2. We understand what's slowing you down.
3. You get a clear plan and quote.

**Email line:** Prefer email? imtiyazsayyid.pro@gmail.com

---

## 8. Footer

- Imtiyaz Sayyid · Business automation and custom systems · Mumbai, India
- Links: LinkedIn (https://www.linkedin.com/in/imtiyazsayyid, opens in a new tab) · Email · © 2026

---

## 9. Products page (`/products`)

A separate page, not part of the one-page home, built to feel like a product catalogue. Linked from the nav and the footer. Products are listed in `lib/products.ts`: add an entry there and it appears in the grid, the search and the category filters (categories are built from the entries).

**Title:** Products — Imtiyaz Sayyid

**Header:** small label "Products"; headline "Software you can start using today."; text "Ready-made tools for growing businesses, built from the systems we make for clients. Try them free and be up and running in minutes, no custom project needed."

**Catalogue toolbar:**
- Search box ("Search, e.g. clinic, billing, appointments"). Every word typed must match the product's name, category, tagline, features or hidden keywords.
- Category chips with counts ("All 1", "Healthcare 1").
- A live result count ("1 product").

**Product tile:**
- The product's real screenshot, loaded from its own site (allowed in `images.remotePatterns` in `next.config.ts`).
- App icon, name, category and "Available now".
- Tagline and feature tags.
- Price ("₹10,000 / year") and trial line.
- Two buttons: **Start free trial** (the product's sign-up page) and **Learn more** (the product's site).

ImtClinic: Healthcare · https://imtclinic.imtiyazsayyid.in · sign-up at /app/signup · tagline "Clinic management for doctors and their front desk. Appointments, patients, prescriptions and bills in one place." · features Appointments & walk-ins, Prescriptions, Billing & UPI, Patient records · 30-day free trial, no card needed.

**In development tile** (shown when not searching): "More products are on the way. We're turning the systems businesses ask us for most into ready-made products. Stay tuned, or tell us what you'd like to see next." Button: Suggest a product.

**No results:** "Nothing for "…" yet. We might build it. Tell us what you need and how your team works today." Buttons: **Suggest it**, which scrolls to the idea box with "I was looking for: …" already typed, and **Show all products**.

**Idea box** (sand band): "What should we build next?" Tell us about the work that eats up your team's day; the ideas we hear most often are the ones we turn into products. A textarea ("What would make your work easier?") and an optional name and business field. "Send on WhatsApp" opens WhatsApp with the idea pre-filled; "Send by email" opens the visitor's email app. Nothing is stored on the site. Beside it: "Need something made just for your business instead?" with Book a call.

---

## 10. 404 page

Same nav (its links lead back to the home page sections) and footer.

- **Label:** Error 404
- **Headline:** This page doesn't exist.
- **Text:** The link may be old or mistyped. Head back to the home page, or book a short call if you were looking for help with your business.
- **Buttons:** Book a call · Back to the home page

---

## Analytics (Google Analytics 4 and Mixpanel)

Both load in production only. GA4: Measurement ID from `NEXT_PUBLIC_GA_ID` (G-VJVTTV1QX6), loaded after the page is interactive. Mixpanel: project token from `NEXT_PUBLIC_MIXPANEL_TOKEN` (project "Imtiyaz Sayyid", US data residency), loaded by `components/analytics/Mixpanel.tsx` with automatic page views (including client-side navigation); autocapture and session replay are off. `trackEvent()` in `lib/analytics.ts` sends every custom event to both. `generate_lead` (a booking request) should be marked as a key event in GA4 once it has been received. Custom events:

| Event | When | Parameter |
|-------|------|-----------|
| `book_call_click` | Any "Book a call" button | `location`: nav, hero, contact, products, work, not_found |
| `whatsapp_click` | WhatsApp button in Contact | |
| `email_click` | Email link in Contact or the footer | |
| `linkedin_click` | LinkedIn link in the footer | |
| `see_work_click` | "See our work" in the hero | |
| `product_click` | A product tile's screenshot, Start free trial or Learn more | `product`: e.g. imtclinic; `action`: screenshot, start_trial, learn_more |
| `product_idea_send` | Sending an idea from the idea box | `channel`: whatsapp, email |
