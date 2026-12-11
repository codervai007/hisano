import Link from "next/link";
import { getContent } from "@/content";
import { Reveal } from "./Reveal";
import { ShowMoreButton } from "./ShowMoreButton";

type Props = {
  /** Show only this many products and drop the rest. */
  limit?: number;
  /** Show this many first; a 「もっと見る」 button reveals the rest. */
  initial?: number;
};

export async function ProductGrid({ limit, initial }: Props) {
  const { detailLabel, endedLabel, newLabel, priceLabel, products, showMore } = await getContent();
  const items = limit ? products.slice(0, limit) : products;
  const collapsible = initial !== undefined && items.length > initial;
  return (
    <>
      <ul
        id="product-grid"
        data-collapsed={collapsible ? "true" : undefined}
        className="product-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((p, i) => (
          <Reveal
            as="li"
            key={p.slug}
            delay={(i % 3) * 90}
            className={`min-w-0 rounded-lg border border-ink/10 bg-card ${p.status === "ended" ? "" : "lift"} ${collapsible && i >= initial ? "product-extra" : ""}`}
          >
            <ProductCard
              href={p.status === "ended" ? undefined : `/product/${p.slug}`}
              ended={p.status === "ended"}
            >
              <div className="relative">
                <div className="mx-auto mb-1 aspect-square w-full max-w-72 overflow-hidden rounded-md bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt=""
                    width={800}
                    height={800}
                    loading="lazy"
                    style={p.zoom ? { transform: `scale(${p.zoom})` } : undefined}
                    className={`size-full object-contain ${p.status === "ended" ? "opacity-50 grayscale" : ""}`}
                  />
                </div>
                {p.status && (
                  <span className={`product-badge ${p.status === "new" ? "product-badge-new" : "product-badge-ended"}`}>
                    【{p.status === "new" ? newLabel : endedLabel}】
                  </span>
                )}
              </div>
              <p className="type-heading text-lg">{p.name}</p>
              {p.price && (
                <>
                  <p className="text-xs tracking-[0.08em] text-stone">{priceLabel}</p>
                  <p className="font-latin text-2xl font-medium tracking-[0.04em] text-brand">{p.price}</p>
                </>
              )}
              {p.status === "ended" ? (
                <span className="btn-pill mt-auto w-full cursor-not-allowed opacity-70">{endedLabel}</span>
              ) : (
                <span className="btn-pill btn-pill-brand mt-auto w-full">{detailLabel}</span>
              )}
            </ProductCard>
          </Reveal>
        ))}
      </ul>
      {collapsible && <ShowMoreButton targetId="product-grid" label={showMore} />}
    </>
  );
}

/** A product card: a link, or a plain block once the product is discontinued. */
function ProductCard({ href, ended, children }: { href?: string; ended: boolean; children: React.ReactNode }) {
  const cls = "flex h-full flex-col gap-3 rounded-lg p-6";
  if (!href) {
    return (
      <div className={cls} aria-disabled={ended || undefined}>
        {children}
      </div>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
