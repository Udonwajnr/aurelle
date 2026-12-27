"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useAddToBag } from "@/components/products/useAddToBag";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";
import PageTitle from "@/components/ui/PageTitle";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice, plural } from "@/lib/utils";

export default function WishlistView() {
  const { ready, items, count, remove } = useWishlist();
  const addToBag = useAddToBag();

  if (!ready) return <Loading label="Loading your wishlist" />;

  if (count === 0) {
    return (
      <EmptyState
        title="Nothing saved yet."
        text="Tap the heart on any product and it will wait for you here."
        image="/images/site/hyaluronic-acid-serum.jpeg"
        action={{ label: "Browse the shop", href: "/shop" }}
      />
    );
  }

  return (
    <>
      <PageTitle title="Wishlist">
        <p>{plural(count, "product")} saved on this device.</p>
      </PageTitle>
      <ul className="border-b border-forest/20">
        <AnimatePresence initial={false}>
          {items.map((product) => {
            const soldOut = product.stock === "out-of-stock";
            return (
              <motion.li
                key={product.slug}
                layout="position"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-[7rem_1fr] gap-6 border-t border-forest/20 py-8 sm:grid-cols-[11rem_1fr] sm:gap-10 lg:grid-cols-[11rem_1fr_auto] lg:items-center"
              >
                <div className="relative aspect-4/5 self-start overflow-clip bg-beige">
                  <Image
                    src={product.images[0].src}
                    alt=""
                    fill
                    quality={90}
                    sizes="176px"
                    className="object-cover object-[50%_80%]"
                  />
                </div>
                <div>
                  <h2 className="font-display text-[clamp(1.5rem,3vw,2.75rem)] leading-tight">
                    <AppLink
                      href={`/products/${product.slug}`}
                      className="decoration-gold decoration-2 underline-offset-8 hover:underline"
                    >
                      {product.name}
                    </AppLink>
                  </h2>
                  <p className="mt-2">
                    {product.size}, {formatPrice(product.price)}
                  </p>
                  <p className="mt-3 max-w-[40ch] leading-relaxed">
                    {product.description}
                  </p>
                </div>
                <div className="col-span-2 flex items-center gap-6 lg:col-span-1 lg:flex-col lg:items-stretch lg:gap-2">
                  <Button
                    type="button"
                    disabled={soldOut}
                    aria-label={`Move ${product.name} to bag`}
                    className="grow"
                    onClick={() => {
                      addToBag(product);
                      remove(product.slug);
                    }}
                  >
                    {soldOut ? "Sold out" : "Move to bag"}
                  </Button>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name} from wishlist`}
                    onClick={() => remove(product.slug)}
                    className="cursor-pointer px-4 py-3 underline decoration-forest/40 underline-offset-4 transition-colors duration-300 hover:decoration-forest"
                  >
                    Remove
                  </button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </>
  );
}
