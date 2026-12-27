"use client";

import ProductCard from "@/components/products/ProductCard";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

/** Up to four products that are not in the bag, in the order of use. */
export default function Suggestions() {
  const { items } = useCart();
  const inBag = new Set(items.map(({ product }) => product.slug));
  const missing = products
    .filter(({ slug, stock }) => !inBag.has(slug) && stock !== "out-of-stock")
    .slice(0, 4);

  if (missing.length === 0) return null;

  return (
    <section
      aria-labelledby="suggestions-title"
      className="mt-24 border-t border-forest/20 pt-16 wide:mt-36"
    >
      <h2
        id="suggestions-title"
        className="mb-10 font-display text-[clamp(2.25rem,4.4vw,4.5rem)] leading-none tracking-[-0.02em]"
      >
        Round out the routine
      </h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-14 lg:grid-cols-4 lg:gap-x-6">
        {missing.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
            sizes="(min-width: 64rem) 23vw, 46vw"
          />
        ))}
      </div>
    </section>
  );
}
