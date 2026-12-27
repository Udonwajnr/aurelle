"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import AppLink from "@/components/ui/AppLink";
import { formatPrice } from "@/lib/utils";
import { useAddToBag } from "./useAddToBag";
import WishlistButton from "./WishlistButton";

/**
 * The link covers the whole card; the wishlist and bag buttons sit above it.
 * Photos are aligned at 85%, where the products touch the surface, so cards of
 * equal height share one ground line whatever their width.
 */
export default function ProductCard({
  product,
  sizes,
  imageClassName = "aspect-4/5",
  headingLevel: Heading = "h3",
  showDescription = false,
}) {
  const addToBag = useAddToBag();
  const [main, alternate] = product.images;
  const soldOut = product.stock === "out-of-stock";

  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative overflow-clip bg-beige ${imageClassName}`}>
        <Image
          src={main.src}
          alt={main.alt}
          fill
          quality={90}
          sizes={sizes}
          className="origin-[50%_85%] object-cover object-[50%_85%] transition-transform duration-[1.4s] ease-settle group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        {alternate && (
          <Image
            src={alternate.src}
            alt=""
            fill
            quality={90}
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-coarse:hidden"
          />
        )}
      </div>

      <WishlistButton
        product={product}
        className="absolute top-0 right-0 z-10 bg-ivory p-3 sm:top-2 sm:right-2 transition-colors duration-300 hover:bg-beige"
      />

      <div className="flex grow flex-col pt-5">
        <Heading className="font-display text-[clamp(1.25rem,1.7vw,1.75rem)] leading-tight text-balance">
          <AppLink
            href={`/products/${product.slug}`}
            className="after:absolute after:inset-0"
          >
            {product.name}
          </AppLink>
        </Heading>
        <p className="mt-2 flex flex-wrap justify-between gap-x-4">
          <span>{product.size}</span>
          <span>{formatPrice(product.price)}</span>
        </p>
        {showDescription && (
          <p className="mt-3 max-w-[36ch] leading-relaxed text-pretty">
            {product.description}
          </p>
        )}
        <div className="mt-auto pt-3">
          <button
            type="button"
            disabled={soldOut}
            aria-label={
              soldOut
                ? `${product.name} is sold out`
                : `Add ${product.name} to bag`
            }
            onClick={() => addToBag(product)}
            className="group/add relative z-10 flex cursor-pointer items-center gap-2 py-2 disabled:cursor-default disabled:opacity-60"
          >
            <span className="relative">
              {soldOut ? "Sold out" : "Add to bag"}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-px bg-current"
              />
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-settle group-hover/add:scale-x-100 group-focus-visible/add:scale-x-100 motion-reduce:transition-none"
              />
            </span>
            {!soldOut && (
              <Plus
                aria-hidden
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-700 ease-settle group-hover/add:rotate-90 motion-reduce:transition-none"
              />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
