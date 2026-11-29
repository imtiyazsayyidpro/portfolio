/**
 * Ready-made products, listed on /products. Add a product by adding an entry
 * here: the catalogue, its search and its category filters all read from this
 * list. Categories are built from the entries, so a new category appears as
 * soon as a product uses it.
 *
 * Screenshots load from the product's own site; add its host to
 * images.remotePatterns in next.config.ts. When a product's screenshot is
 * updated at the same address, change its ?v= date so browsers and the
 * image optimiser's cache fetch the new one.
 */
export type Product = {
  /** Used in Analytics (product_click) and as the React key. */
  id: string;
  name: string;
  category: string;
  /** One line under the name: what it is, for whom. */
  tagline: string;
  /** Short feature tags shown on the tile. */
  features: string[];
  /** Extra words people might search for (not shown). */
  keywords: string[];
  price: string;
  /** Shown after the price, e.g. "/ year". */
  per: string;
  trial: string;
  /** The product's own site ("Learn more"). */
  url: string;
  /** Where "Start free trial" goes. */
  signupUrl: string;
  /** App icon (SVG on the product's site, served as-is). */
  icon: string;
  screenshot: { src: string; alt: string; width: number; height: number };
};

export const products: Product[] = [
  {
    id: "imtclinic",
    name: "ImtClinic",
    category: "Healthcare",
    tagline:
      "Clinic management for doctors and their front desk. Appointments, patients, prescriptions and bills in one place.",
    features: ["Appointments & walk-ins", "Prescriptions", "Billing & UPI", "Patient records"],
    keywords: [
      "clinic",
      "doctor",
      "hospital",
      "medical",
      "OPD",
      "queue",
      "token",
      "appointment",
      "prescription",
      "letterhead",
      "billing",
      "invoice",
      "patients",
      "reception",
    ],
    price: "₹10,000",
    per: "/ year",
    trial: "30-day free trial · no card needed",
    url: "https://imtclinic.imtiyazsayyid.in",
    signupUrl: "https://imtclinic.imtiyazsayyid.in/app/signup",
    icon: "https://imtclinic.imtiyazsayyid.in/icon.svg?v=20261129",
    screenshot: {
      src: "https://imtclinic.imtiyazsayyid.in/screens/today.webp?v=20261129-2035",
      alt: "ImtClinic's home screen: today's appointments, the waiting queue, money collected and follow-ups due",
      width: 2880,
      height: 1800,
    },
  },
];
