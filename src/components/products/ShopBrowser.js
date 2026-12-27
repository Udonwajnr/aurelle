"use client";

import { Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import AppLink from "@/components/ui/AppLink";
import TextLink from "@/components/ui/TextLink";
import { getCategory, products } from "@/data/products";
import { shopLinks } from "@/data/navigation";
import { plural } from "@/lib/utils";
import ProductCard from "./ProductCard";

const SORTS = {
  featured: { label: "Order of use" },
  "price-asc": {
    label: "Price, low to high",
    compare: (a, b) => a.price - b.price,
  },
  "price-desc": {
    label: "Price, high to low",
    compare: (a, b) => b.price - a.price,
  },
  "name-asc": {
    label: "Name, A to Z",
    compare: (a, b) => a.name.localeCompare(b.name, "en"),
  },
  "name-desc": {
    label: "Name, Z to A",
    compare: (a, b) => b.name.localeCompare(a.name, "en"),
  },
};

const EASE = [0.16, 1, 0.3, 1];

function shopUrl({ category, sort }) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (sort !== "featured") params.set("sort", sort);
  return params.size ? `/shop?${params}` : "/shop";
}

/** Reads category and sort from the address, so a view can be shared. */
export function ShopFromUrl() {
  const params = useSearchParams();
  const category = getCategory(params.get("category"))?.id;
  const sort = Object.hasOwn(SORTS, params.get("sort") ?? "")
    ? params.get("sort")
    : "featured";

  return <ShopBrowser category={category} sort={sort} />;
}

export default function ShopBrowser({ category, sort = "featured" }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  const matches = products.filter((product) => {
    if (category && product.category !== category) return false;
    const text = [
      product.name,
      product.description,
      getCategory(product.category).label,
      ...product.ingredients,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const { compare } = SORTS[sort];
  const results = compare ? matches.toSorted(compare) : matches;
  const isDefaultView = !category && !words.length && sort === "featured";

  return (
    <>
      <div className="flex flex-col gap-8 border-t border-forest/20 pt-6 xl:flex-row xl:items-end xl:justify-between">
        <nav aria-label="Product categories">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {shopLinks.map(({ label, href }) => {
              const id = href.split("category=")[1];
              const current = id === category;
              return (
                <li key={href}>
                  <AppLink
                    href={shopUrl({ category: id, sort })}
                    scroll={false}
                    aria-current={current ? "page" : undefined}
                    className="relative block py-2 text-lg"
                  >
                    {label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-1 h-0.5 origin-left bg-gold transition-transform duration-500 ease-settle motion-reduce:transition-none ${current ? "" : "scale-x-0"}`}
                    />
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
          <label className="relative block sm:w-64">
            <span className="sr-only">Search products</span>
            <Search
              aria-hidden
              size={18}
              strokeWidth={1.5}
              className="absolute top-1/2 left-0 -translate-y-1/2"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="w-full border-b border-forest bg-transparent py-2 pl-8 text-lg placeholder:text-forest/70 focus:border-b-2 focus-visible:outline-none"
            />
          </label>
          <label className="flex items-center gap-3">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) =>
                window.history.replaceState(
                  null,
                  "",
                  shopUrl({ category, sort: event.target.value }),
                )
              }
              className="select-arrow grow cursor-pointer border-b border-forest py-2.5 pr-8"
            >
              {Object.entries(SORTS).map(([id, { label }]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p role="status" className="mt-8 mb-6">
        {plural(results.length, "product")}
      </p>

      {results.length === 0 ? (
        <div className="border-t border-forest/20 py-20">
          <h2 className="max-w-[18ch] font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-tight">
            Nothing matches “{query.trim()}”.
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
            Try a product type such as “serum” or “cream”, or look through
            everything.
          </p>
          <TextLink
            type="button"
            className="mt-6 text-lg"
            onClick={() => {
              setQuery("");
              window.history.replaceState(null, "", "/shop");
            }}
          >
            Show all products
          </TextLink>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {isDefaultView && (
              <motion.div
                key="campaign"
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative col-span-2 aspect-4/3 overflow-clip bg-beige lg:aspect-auto"
              >
                <Image
                  src="/images/site/model-with-range.jpeg"
                  alt="The Aurelle model beside all six products on travertine steps."
                  fill
                  loading="eager"
                  quality={90}
                  sizes="(min-width: 64rem) 70vw, 130vw"
                  className="object-cover object-[52%_50%]"
                />
              </motion.div>
            )}
            {results.map((product, index) => (
              <motion.div
                key={product.slug}
                layout="position"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: index * 0.04 }}
              >
                <ProductCard
                  product={product}
                  headingLevel="h2"
                  sizes="(min-width: 64rem) 23vw, 46vw"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
