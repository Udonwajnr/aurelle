import { createPersistedStore } from "./persistedStore";

/** The latest demo order, kept for this browser tab only. Null when none. */
export const orderStore = createPersistedStore({
  key: "aurelle-demo-order",
  area: "sessionStorage",
  clean: (stored) => (stored?.reference && stored.lines ? stored : null),
});

function createReference() {
  const values = crypto.getRandomValues(new Uint8Array(6));
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return `DEMO-${Array.from(values, (value) => letters[value % letters.length]).join("")}`;
}

/**
 * Creates a demonstration order in the browser. Nothing is charged or sent.
 *
 * To go live, replace the body with a request to your own server, which should
 * look up prices itself, create the order, start the payment with the chosen
 * provider and return the same shape. Throw to keep the customer on the
 * checkout page with their bag intact.
 */
export async function placeOrder({ details, shipping, payment, items }) {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const lines = items.map(({ product, quantity, total }) => ({
    slug: product.slug,
    quantity,
    total,
  }));
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);

  const order = {
    reference: createReference(),
    details,
    shipping,
    payment,
    lines,
    subtotal,
    total: subtotal + shipping.price,
  };
  orderStore.write(order);
  return order;
}
