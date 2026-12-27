"use client";

import { createContext, useContext } from "react";
import { getProduct } from "@/data/products";
import { createPersistedStore } from "@/lib/persistedStore";

const store = createPersistedStore({
  key: "aurelle-wishlist",
  clean: (stored) =>
    Array.isArray(stored) ? [...new Set(stored)].filter(getProduct) : [],
});

const add = (slug) =>
  store.write([...store.read().filter((saved) => saved !== slug), slug]);
const remove = (slug) =>
  store.write(store.read().filter((saved) => saved !== slug));

const WishlistContext = createContext(null);

/** { ready, items: [product], count, has(slug), add, remove } */
export const useWishlist = () => useContext(WishlistContext);

export function WishlistProvider({ children }) {
  const slugs = store.useValue();

  return (
    <WishlistContext
      value={{
        ready: slugs !== undefined,
        items: (slugs ?? []).map(getProduct),
        count: slugs?.length ?? 0,
        has: (slug) => slugs?.includes(slug) ?? false,
        add,
        remove,
      }}
    >
      {children}
    </WishlistContext>
  );
}
