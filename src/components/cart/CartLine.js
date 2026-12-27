"use client";

import Image from "next/image";
import AppLink from "@/components/ui/AppLink";
import QuantityStepper from "@/components/ui/QuantityStepper";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

/** One product in the bag. `compact` is the narrow side panel version. */
export default function CartLine({ item, compact = false }) {
  const { product, quantity, total } = item;
  const { setQuantity, remove } = useCart();

  return (
    <li
      className={`grid gap-5 border-t border-forest/20 py-6 ${
        compact
          ? "grid-cols-[6rem_1fr]"
          : "grid-cols-[6rem_1fr] sm:grid-cols-[9rem_1fr] sm:gap-8 sm:py-8"
      }`}
    >
      <div className="relative aspect-3/4 self-start overflow-clip bg-beige">
        <Image
          src={product.images[0].src}
          alt=""
          fill
          quality={90}
          sizes="144px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              className={`font-display leading-snug ${compact ? "text-xl" : "text-xl sm:text-3xl"}`}
            >
              <AppLink
                href={`/products/${product.slug}`}
                className="decoration-gold decoration-2 underline-offset-4 hover:underline"
              >
                {product.name}
              </AppLink>
            </h2>
            <p className="mt-1">
              {product.size}, {formatPrice(product.price)} each
            </p>
          </div>
          <p
            className={`tabular-nums ${compact ? "" : "sm:text-xl"}`}
            aria-label={`Total ${formatPrice(total)}`}
          >
            {formatPrice(total)}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <QuantityStepper
            name={product.name}
            value={quantity}
            onChange={(next) => setQuantity(product.slug, next)}
          />
          <button
            type="button"
            aria-label={`Remove ${product.name}`}
            onClick={() => remove(product.slug)}
            className="cursor-pointer py-2 underline decoration-forest/40 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
