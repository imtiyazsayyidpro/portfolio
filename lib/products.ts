/**
 * Ready-made products, listed on /products. Add a new product by adding an
 * entry here; the page, its cards and the structured data read from this list.
 */
export type Product = {
  /** Used in Analytics (product_click) and as the React key. */
  id: string;
  name: string;
  /** Who it's for, shown above the name. */
  audience: string;
  /** One sentence on what it does, in the owner's words. */
  summary: string;
  /** Three or four things it handles. */
  highlights: string[];
  /** Price and trial, as the product site states them. */
  price: string;
  trial: string;
  /** The product's own site. Clicking the card goes here. */
  url: string;
};

export const products: Product[] = [
  {
    id: "imtclinic",
    name: "ImtClinic",
    audience: "For clinics and doctors",
    summary:
      "Appointments, patients, prescriptions and bills in one place, for you and your front desk. Set up your clinic in about five minutes.",
    highlights: [
      "Walk-in tokens and booked appointments in one live queue",
      "Prescriptions printed on your own letterhead",
      "Bills in cash, UPI or card, and a daily summary",
      "Works on any phone or computer, nothing to install",
    ],
    price: "₹10,000 a year",
    trial: "30-day free trial, no card needed",
    url: "https://imtclinic.imtiyazsayyid.in",
  },
];
