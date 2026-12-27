"use client";

import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { MAX_QUANTITY } from "@/data/store";

/** Adds to the bag and confirms it, including when the limit is reached. */
export function useAddToBag() {
  const { add, items } = useCart();
  const toast = useToast();

  return (product, quantity = 1) => {
    const inBag =
      items.find((item) => item.product.slug === product.slug)?.quantity ?? 0;
    const added = Math.min(quantity, MAX_QUANTITY - inBag);
    if (added > 0) add(product.slug, added);

    const message =
      added === quantity
        ? `${product.name} added to your bag.`
        : `${MAX_QUANTITY} of each product is the most a bag can hold.`;
    toast({ message, action: { label: "View bag", href: "/cart" } });
  };
}
