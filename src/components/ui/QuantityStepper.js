"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/data/store";

export default function QuantityStepper({
  name,
  value,
  onChange,
  min = 1,
  className = "",
}) {
  const button =
    "cursor-pointer p-4 transition-colors duration-300 hover:bg-beige disabled:pointer-events-none disabled:opacity-40";

  return (
    <div
      role="group"
      aria-label={`Quantity of ${name}`}
      className={`inline-flex items-center border border-forest/40 ${className}`}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        <Minus aria-hidden size={16} strokeWidth={1.5} />
      </button>
      <span aria-live="polite" className="min-w-8 text-center tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        <Plus aria-hidden size={16} strokeWidth={1.5} />
      </button>
    </div>
  );
}
