"use client";

import CartLine from "@/components/cart/CartLine";
import Button from "@/components/ui/Button";
import Panel from "@/components/ui/Panel";
import TextLink from "@/components/ui/TextLink";
import { useCart } from "@/context/CartContext";
import { formatPrice, plural } from "@/lib/utils";

export default function BagPanel({ onClose }) {
  const { items, count, subtotal } = useCart();

  return (
    <Panel title="Your bag" onClose={onClose}>
      <p role="status" className="sr-only">
        {plural(count, "item")} in your bag
      </p>

      {items.length === 0 ? (
        <div className="my-auto">
          <p className="font-display text-4xl leading-tight">
            Nothing here yet.
          </p>
          <TextLink href="/shop" className="mt-6">
            Go to the shop
          </TextLink>
        </div>
      ) : (
        <>
          <ul className="mb-8 border-b border-forest/20">
            {items.map((item) => (
              <CartLine key={item.product.slug} item={item} compact />
            ))}
          </ul>
          <div className="sticky -bottom-8 mt-auto -mb-8 bg-ivory pt-4 pb-6">
            <p className="flex justify-between text-lg">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </p>
            <Button href="/checkout" className="mt-5 w-full">
              Checkout
            </Button>
            <div className="mt-3 text-center">
              <TextLink href="/cart">View bag</TextLink>
            </div>
          </div>
        </>
      )}
    </Panel>
  );
}
