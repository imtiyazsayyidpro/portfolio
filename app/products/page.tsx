import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Nav } from "@/components/Nav";
import { IdeaBox } from "@/components/products/IdeaBox";
import { ProductCard } from "@/components/products/ProductCard";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { Container } from "@/components/ui/Container";
import { products } from "@/lib/products";
import { revealItem } from "@/lib/reveal";

const description =
  "Ready-made products for growing businesses, built from real client work. Start with ImtClinic for clinics; more are in development.";

export const metadata: Metadata = {
  title: "Products — Imtiyaz Sayyid",
  description,
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products — Imtiyaz Sayyid",
    description,
    url: "/products",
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
        {/* Intro */}
        <section aria-labelledby="products-title">
          <Container className="pt-14 pb-12 md:pt-[88px] md:pb-16">
            <Reveal className="grid items-end gap-x-[72px] gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <h1
                {...revealItem()}
                id="products-title"
                className="font-display text-[clamp(44px,6vw,84px)] leading-[1] tracking-[-0.035em] text-balance"
              >
                Ready-made tools for the work you do every day.
              </h1>
              <p {...revealItem()} className="text-[18px] leading-[1.55] text-body md:text-[19px] lg:pb-2">
                Some problems come up in business after business. We turn the
                best of what we&apos;ve built for clients into products you can
                start using today, without waiting for a custom project.
              </p>
            </Reveal>
          </Container>
        </section>

        {/* Products */}
        <section aria-label="Our products">
          <Container className="pb-20 md:pb-[120px]">
            <Reveal as="ul" className="grid gap-6">
              {products.map((product) => (
                <li key={product.id} {...revealItem()}>
                  <ProductCard product={product} />
                </li>
              ))}
              <li {...revealItem()}>
                <div className="flex flex-col gap-4 rounded-card border border-dashed border-[#cfc8ba] px-6 py-8 md:flex-row md:items-center md:justify-between md:px-9">
                  <div>
                    <p className="text-[14px] font-semibold text-gold-text">In development</p>
                    <h2 className="mt-2 font-display text-[28px] leading-[1.15] tracking-[-0.015em] md:text-[32px]">
                      More products are on the way.
                    </h2>
                    <p className="mt-2 max-w-[560px] text-[16px] text-body">
                      We&apos;re turning the systems businesses ask us for most
                      into ready-made products. Stay tuned.
                    </p>
                  </div>
                  <a
                    href="#ideas"
                    className="btn shrink-0 self-start text-ink shadow-[inset_0_0_0_1px_#cfc8ba] hover:shadow-[inset_0_0_0_1px_var(--color-ink)] md:self-center"
                  >
                    Suggest a product
                  </a>
                </div>
              </li>
            </Reveal>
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
                <p>
                  Need something made just for your business instead?
                </p>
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
