"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import QuantityStepper from "@/components/ui/QuantityStepper";
import { useAddToBag } from "./useAddToBag";
import WishlistButton from "./WishlistButton";

const STOCK = {
  "in-stock": "In stock",
  "low-stock": "Only a few left",
  "out-of-stock": "Sold out",
};

export default function PurchaseForm({ product }) {
  const [quantity, setQuantity] = useState(1);
  const addToBag = useAddToBag();
  const soldOut = product.stock === "out-of-stock";

  return (
    <div>
      <p>{STOCK[product.stock]}</p>
      <div className="mt-4 flex gap-3">
        <QuantityStepper
          name={product.name}
          value={quantity}
          onChange={setQuantity}
        />
        <Button
          type="button"
          disabled={soldOut}
          className="grow"
          onClick={() => {
            addToBag(product, quantity);
            setQuantity(1);
          }}
        >
          {soldOut ? "Sold out" : "Add to bag"}
        </Button>
      </div>
      <WishlistButton
        product={product}
        showLabel
        className="mt-3 min-h-14 w-full border border-forest/40 transition-colors duration-300 hover:bg-beige"
      />
    </div>
  );
}
