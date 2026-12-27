"use client";

import { createContext, useContext } from "react";
import { getProduct } from "@/data/products";
import { MAX_QUANTITY } from "@/data/store";
import { createPersistedStore } from "@/lib/persistedStore";

/** Quantities keyed by product slug, so a product can only appear once. */
const store = createPersistedStore({
  key: "aurelle-bag",
  clean: (stored) =>
    Object.fromEntries(
      Object.entries(stored ?? {})
        .filter(
          ([slug, quantity]) =>
            getProduct(slug) && Number.isInteger(quantity) && quantity > 0,
        )
        .map(([slug, quantity]) => [slug, Math.min(quantity, MAX_QUANTITY)]),
    ),
});

function setQuantity(slug, quantity) {
  const next = { ...store.read() };
  if (quantity > 0) next[slug] = Math.min(quantity, MAX_QUANTITY);
  else delete next[slug];
  store.write(next);
}

const actions = {
  setQuantity,
  add: (slug, quantity = 1) =>
    setQuantity(slug, (store.read()[slug] ?? 0) + quantity),
  remove: (slug) => setQuantity(slug, 0),
  clear: () => store.write({}),
};

const CartContext = createContext(null);

/**
 * { ready, items: [{ product, quantity, total }], count, subtotal,
 *   add, setQuantity, remove, clear }. Amounts are in pence. `ready` is false
 * until the saved bag has been read in the browser.
 */
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const quantities = store.useValue();
  const items = Object.entries(quantities ?? {}).map(([slug, quantity]) => {
    const product = getProduct(slug);
    return { product, quantity, total: product.price * quantity };
  });

  return (
    <CartContext
      value={{
        ready: quantities !== undefined,
        items,
        count: items.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: items.reduce((sum, item) => sum + item.total, 0),
        ...actions,
      }}
    >
      {children}
    </CartContext>
  );
}
