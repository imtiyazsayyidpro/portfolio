import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Nav } from "@/components/Nav";
import { IdeaBox } from "@/components/products/IdeaBox";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { Container } from "@/components/ui/Container";
import { revealItem } from "@/lib/reveal";
import { site } from "@/lib/site";

const description =
  "Ready-made software for growing businesses that you can start using today. Try ImtClinic for clinics free for 30 days; more products are in development.";

const title = "Products — Imtiyaz Sayyid";

/*
 * Link previews (WhatsApp, LinkedIn, X). A page's openGraph and twitter
 * objects replace the site-wide ones from app/layout.tsx rather than merging
 * with them, so everything a preview needs is set here, including the image:
 * ImtClinic's real home screen, as a 1200 × 630 JPEG (public/og-products.jpg).
 * Bump ?v= when the image changes, so link previews fetch the new one.
 */
const previewImage = {
  url: "/og-products.jpg?v=3",
  width: 1200,
  height: 630,
  alt: "ImtClinic's home screen: today's appointments, the waiting queue and money collected",
  type: "image/jpeg",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: {
    title,
    description,
    url: "/products",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
};

export default function ProductsPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-pill bg-surface px-4 py-2 text-[14px] font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60"
      >
        Skip to content
      </a>
      <Nav linkPrefix="/" current="/products" />
      <main id="main">
        {/* Catalogue */}
        <section aria-labelledby="products-title">
          <Container className="pt-12 pb-20 md:pt-16 md:pb-[120px]">
            <Reveal className="mb-10 grid items-end gap-x-[72px] gap-y-4 md:mb-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <p {...revealItem()} className="text-[14px] font-semibold text-gold-text">
                  Products
                </p>
                <h1
                  {...revealItem()}
                  id="products-title"
                  className="mt-3 font-display text-[clamp(40px,5vw,68px)] leading-[1.02] tracking-[-0.03em] text-balance"
                >
                  Software you can start using today.
                </h1>
              </div>
              <p {...revealItem()} className="text-[17px] leading-[1.55] text-body md:text-[18px] lg:pb-2">
                Ready-made tools for growing businesses, built from the systems
                we make for clients. Try them free and be up and running in
                minutes, no custom project needed.
              </p>
            </Reveal>

            <ProductCatalog />
          </Container>
        </section>

        {/* Ideas */}
        <section id="ideas" aria-labelledby="ideas-title" className="border-y border-line bg-sand">
          <Container className="grid gap-x-[72px] gap-y-10 py-20 md:py-[120px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Reveal>
              <h2
                {...revealItem()}
                id="ideas-title"
                className="font-display text-[clamp(40px,5vw,64px)] leading-[1.02] tracking-[-0.03em]"
              >
                What should we build next?
              </h2>
              <div {...revealItem()} className="mt-6 max-w-[440px] space-y-4 text-body">
                <p>
                  Tell us about the work that eats up your team&apos;s day. The
                  ideas we hear most often are the ones we turn into products.
                </p>
                <p>Need something made just for your business instead?</p>
              </div>
              <div {...revealItem()} className="mt-6">
                <BookCallButton location="products" variant="quiet" />
              </div>
            </Reveal>
            <Reveal self>
              <IdeaBox />
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
