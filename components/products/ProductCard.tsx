import { productPreviews } from "@/components/products/ProductPreviews";
import { trackClick } from "@/lib/analytics";
import type { Product } from "@/lib/products";

/**
 * One product. The whole card is a link to the product's own site, so it's
 * one big, obvious target; the preview on the right is a recreated screen.
 */
export function ProductCard({ product }: { product: Product }) {
  const Preview = productPreviews[product.id];

  return (
    <a
      href={product.url}
      {...trackClick("product_click", { product: product.id })}
      className="group grid gap-8 rounded-card border border-[#e2dccf] bg-surface p-6 text-ink no-underline shadow-card transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1 hover:text-ink hover:shadow-[0_30px_60px_-36px_rgb(21_32_58/0.5)] md:p-9 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14"
    >
      <div className="flex flex-col">
        <p className="text-[14px] font-semibold text-gold-text">{product.audience}</p>
        <h2 className="mt-2.5 font-display text-[36px] leading-[1.05] tracking-[-0.02em] md:text-[44px]">
          {product.name}
        </h2>
        <p className="mt-4 max-w-[520px] text-[17px] text-body">{product.summary}</p>

        <ul className="mt-6 space-y-2.5 text-[15px]">
          {product.highlights.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-pill bg-gold" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-line pt-6 lg:mt-auto">
          <p>
            <span className="block font-display text-[24px] leading-tight">{product.price}</span>
            <span className="text-[14px] text-muted">{product.trial}</span>
          </p>
          <span className="btn bg-navy text-white group-hover:bg-navy-deep">
            Visit {product.name}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>

      {Preview && (
        <div className="self-center rounded-[18px] bg-sand p-3 md:p-4">
          <Preview />
          <p className="mt-2.5 px-1 text-[12px] text-muted">Recreation with sample data</p>
        </div>
      )}
    </a>
  );
}
