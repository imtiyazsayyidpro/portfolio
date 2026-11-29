"use client";

import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { trackClick } from "@/lib/analytics";
import { products, type Product } from "@/lib/products";

/** Fired to fill the idea box with a search that found nothing (see IdeaBox). */
export const PREFILL_IDEA_EVENT = "products:prefill-idea";

const ALL = "All";

function matches(product: Product, query: string) {
  if (!query) return true;
  const haystack = [
    product.name,
    product.category,
    product.tagline,
    ...product.features,
    ...product.keywords,
  ]
    .join(" ")
    .toLowerCase();
  // Every word typed has to appear somewhere
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

/**
 * The catalogue: search, category chips (built from the product list, with
 * counts), and a grid of product tiles. A search with no results offers to
 * send it to us as an idea.
 */
export function ProductCatalog() {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
    }
    return [
      { name: ALL, count: products.length },
      ...[...counts].map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const visible = products.filter(
    (product) => (category === ALL || product.category === category) && matches(product, query.trim()),
  );
  const filtering = query.trim() !== "" || category !== ALL;

  const suggest = () => {
    window.dispatchEvent(new CustomEvent(PREFILL_IDEA_EVENT, { detail: query.trim() }));
    document.getElementById("ideas")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-[440px]">
          <label htmlFor={searchId} className="sr-only">
            Search products
          </label>
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search, e.g. clinic, billing, appointments"
            autoComplete="off"
            className="block min-h-12 w-full rounded-pill border border-line-strong bg-surface pr-4 pl-11 text-[16px] text-ink placeholder:text-faint focus:border-ink focus:outline-none"
          />
        </div>

        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((item) => {
            const active = category === item.name;
            return (
              <button
                key={item.name}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.name)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-pill px-4 text-[14px] font-semibold transition-colors ${
                  active
                    ? "bg-ink text-white"
                    : "bg-surface text-body shadow-[inset_0_0_0_1px_var(--color-line-strong)] hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
                }`}
              >
                {item.name}
                <span className={`text-[12px] ${active ? "text-white/70" : "text-muted"}`}>{item.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="mt-5 text-[14px] text-muted">
        {visible.length === 1 ? "1 product" : `${visible.length} products`}
        {filtering && visible.length > 0 ? " found" : ""}
      </p>

      {/* Grid */}
      <ul className="mt-4 grid gap-6 lg:grid-cols-2">
        {visible.map((product) => (
          <li key={product.id}>
            <ProductTile product={product} />
          </li>
        ))}

        {visible.length === 0 ? (
          <li className="lg:col-span-2">
            <div className="flex flex-col items-start gap-4 rounded-card border border-dashed border-[#cfc8ba] px-6 py-10 md:px-10">
              <h2 className="font-display text-[28px] leading-[1.15] tracking-[-0.015em]">
                {query.trim() ? <>Nothing for &ldquo;{query.trim()}&rdquo; yet.</> : "Nothing here yet."}
              </h2>
              <p className="max-w-[520px] text-body">
                We might build it. Tell us what you need and how your team works today.
              </p>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={suggest} className="btn cursor-pointer bg-navy text-white hover:bg-navy-deep">
                  Suggest it
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory(ALL);
                  }}
                  className="btn cursor-pointer text-ink shadow-[inset_0_0_0_1px_#cfc8ba] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
                >
                  Show all products
                </button>
              </div>
            </div>
          </li>
        ) : (
          !filtering && (
            <li>
              <div className="flex h-full min-h-[320px] flex-col items-start justify-center gap-4 rounded-card border border-dashed border-[#cfc8ba] px-6 py-10 md:px-10">
                <span className="rounded-pill bg-gold-tint px-3 py-1 text-[12px] font-semibold text-[#6a5022]">
                  In development
                </span>
                <h2 className="font-display text-[30px] leading-[1.1] tracking-[-0.015em]">
                  More products are on the way.
                </h2>
                <p className="max-w-[420px] text-body">
                  We&apos;re turning the systems businesses ask us for most into
                  ready-made products. Stay tuned, or tell us what you&apos;d like to
                  see next.
                </p>
                <a
                  href="#ideas"
                  className="btn text-ink shadow-[inset_0_0_0_1px_#cfc8ba] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
                >
                  Suggest a product
                </a>
              </div>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

function ProductTile({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-[#e2dccf] bg-surface shadow-card transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(21_32_58/0.5)]">
      {/* Real product screen */}
      <a
        href={product.url}
        tabIndex={-1}
        aria-hidden="true"
        {...trackClick("product_click", { product: product.id, action: "screenshot" })}
        className="block bg-sand px-5 pt-5 md:px-7 md:pt-7"
      >
        <div className="overflow-hidden rounded-t-[12px] border border-b-0 border-line-strong shadow-[0_-10px_30px_-20px_rgb(21_32_58/0.35)]">
          <Image
            src={product.screenshot.src}
            alt=""
            width={product.screenshot.width}
            height={product.screenshot.height}
            sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, 92vw"
            className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.015]"
          />
        </div>
      </a>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center gap-3.5">
          <Image src={product.icon} alt="" width={48} height={48} unoptimized className="size-12 shrink-0" />
          <div className="min-w-0">
            <h2 className="font-display text-[28px] leading-[1.05] tracking-[-0.015em]">
              <a href={product.url} className="text-ink no-underline hover:text-ink">
                {product.name}
              </a>
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <span className="font-semibold text-gold-text">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="size-1.5 rounded-pill bg-gold" />
                Available now
              </span>
            </p>
          </div>
        </div>

        <p className="mt-4 text-[16px] text-body">{product.tagline}</p>

        <ul aria-label="Features" className="mt-4 flex flex-wrap gap-2">
          {product.features.map((feature) => (
            <li key={feature} className="rounded-pill bg-wash px-3 py-1.5 text-[13px] font-medium text-body shadow-[inset_0_0_0_1px_var(--color-hairline)]">
              {feature}
            </li>
          ))}
        </ul>

        {/* mt-auto pins the price row to the bottom when tiles in a row
            differ in height; pt-7 keeps a real gap above the divider even
            when there's no spare height for mt-auto to use. */}
        <div className="mt-auto pt-7">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5 border-t border-line pt-6">
            <p>
              <span className="font-display text-[30px] leading-none">{product.price}</span>
              <span className="ml-1 text-[15px] text-muted">{product.per}</span>
              <span className="mt-1.5 block text-[13px] text-muted">{product.trial}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={product.signupUrl}
                {...trackClick("product_click", { product: product.id, action: "start_trial" })}
                className="btn bg-navy text-white hover:bg-navy-deep hover:text-white"
              >
                Start free trial
              </a>
              <a
                href={product.url}
                {...trackClick("product_click", { product: product.id, action: "learn_more" })}
                className="btn text-ink shadow-[inset_0_0_0_1px_#cfc8ba] hover:text-ink hover:shadow-[inset_0_0_0_1px_var(--color-ink)]"
              >
                Learn more
                <span className="sr-only"> about {product.name}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
