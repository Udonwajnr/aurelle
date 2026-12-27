"use client";

import Image from "next/image";
import { useState } from "react";
import AppLink from "@/components/ui/AppLink";
import Panel from "@/components/ui/Panel";
import { products } from "@/data/products";
import { formatPrice, plural } from "@/lib/utils";

export default function SearchPanel({ onClose }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = products.filter(({ name, description, when }) => {
    // Only the time of day: the rest of `when` names other products.
    const [timeOfDay] = when.split(",");
    const text = `${name} ${description} ${timeOfDay}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <Panel title="Search" onClose={onClose}>
      <label htmlFor="product-search" className="mt-6">
        Find a product
      </label>
      <input
        id="product-search"
        type="search"
        data-autofocus
        autoComplete="off"
        placeholder="Serum, SPF, evening"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mt-2 w-full border-b border-forest bg-transparent py-3 font-display text-3xl placeholder:text-forest/60 focus-visible:outline-none focus:border-b-2"
      />
      <p role="status" className="mt-6">
        {results.length === 0
          ? "No match. Try “serum”, “cream” or “evening”."
          : plural(results.length, "product")}
      </p>
      <ul className="mt-4">
        {results.map((product) => (
          <li key={product.slug} className="border-t border-forest/20">
            <AppLink
              href={`/products/${product.slug}`}
              className="group grid w-full grid-cols-[4rem_1fr] items-center gap-5 py-4 text-left"
            >
              <span className="relative aspect-3/4 overflow-clip bg-beige">
                <Image
                  src={product.images[0].src}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-700 ease-settle group-hover:scale-105 motion-reduce:transition-none"
                />
              </span>
              <span>
                <span className="block font-display text-xl leading-snug">
                  {product.name}
                </span>
                <span className="mt-1 block">
                  {product.size}, {formatPrice(product.price)}
                </span>
              </span>
            </AppLink>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
