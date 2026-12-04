/**
 * The six services, shared by the "What we build" section (which shows the
 * short line) and the structured data (JSON-LD, the full description), so
 * the two never drift apart. The first entry is the core service.
 */
export const services = [
  {
    title: "Custom business systems",
    short: "Your own CRM or ERP, built around how your team works.",
    description:
      "One place for your leads, orders, payments and production, set up around how your team already works. Your own CRM or ERP, without the parts you don't need.",
  },
  {
    title: "Websites",
    short: "Clear, fast websites that explain what you do.",
    description:
      "A clear, fast website that explains what you do and makes it easy to get in touch.",
  },
  {
    title: "E-commerce stores",
    short: "Online stores your team can run day to day.",
    description:
      "An online store that takes orders and payments, and is easy for your team to run day to day.",
  },
  {
    title: "Automation and AI",
    short: "Repetitive work, handed to the system.",
    description:
      "Hand the repetitive work to the system: documents that create themselves, updates that reach the right people, and AI that answers questions about your business in plain English.",
  },
  {
    title: "Connecting your tools",
    short: "WhatsApp, payments and accounting, working together.",
    description:
      "Your payment gateway, WhatsApp, accounting and existing software, working together instead of being copied between by hand.",
  },
  {
    title: "Ongoing support",
    short: "We keep it running and keep improving it.",
    description:
      "We keep everything running, fix issues quickly and keep improving it as your business grows.",
  },
] as const;
