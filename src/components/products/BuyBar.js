"use client";

import { inView } from "motion/react";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { useAddToBag } from "./useAddToBag";

/**
 * Keeps "Add to bag" within reach on small screens. It sticks to the bottom
 * while the product is on screen, and steps aside whenever the main purchase
 * form (`formId`) is visible.
 */
export default function BuyBar({ product, formId }) {
  const [visible, setVisible] = useState(false);
  const addToBag = useAddToBag();

  useEffect(
    () =>
      inView(`#${formId}`, () => {
        setVisible(false);
        return () => setVisible(true);
      }),
    [formId],
  );

  if (product.stock === "out-of-stock") return null;

  return (
    <div
      inert={!visible}
      className={`sticky bottom-0 z-30 flex items-center gap-4 border-t border-forest/20 bg-ivory px-(--gutter) py-3 transition-[translate,opacity] duration-500 ease-settle motion-reduce:transition-none lg:hidden ${
        visible ? "" : "translate-y-full opacity-0"
      }`}
    >
      <p className="mr-auto leading-snug">
        <span className="block font-display text-lg">{product.name}</span>
        {formatPrice(product.price)}
      </p>
      <Button
        type="button"
        className="shrink-0 px-6"
        onClick={() => addToBag(product)}
      >
        Add to bag
      </Button>
    </div>
  );
}
