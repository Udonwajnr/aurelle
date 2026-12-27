import ProductCard from "@/components/products/ProductCard";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import TextLink from "@/components/ui/TextLink";
import { products } from "@/data/products";

// Column widths on large screens, out of 12. Tiles share one height (--tile).
const WIDE = [
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-5",
];

export default function Range() {
  const featured = products.filter((product) => product.featured);

  return (
    <section
      id="range"
      aria-labelledby="range-title"
      className="bg-ivory px-(--gutter) pb-32 wide:pb-48"
    >
      <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <RevealText
          as="h2"
          id="range-title"
          className="font-display text-[clamp(3.5rem,10vw,10rem)] leading-[0.95] tracking-[-0.02em]"
        >
          The range
        </RevealText>
        <div className="max-w-[30ch] text-lg leading-relaxed lg:pb-3">
          <p>Six products, set out in the order you would reach for them.</p>
          <TextLink href="/shop" className="mt-3">
            Visit the shop
          </TextLink>
        </div>
      </div>

      <Reveal className="grid grid-cols-2 gap-x-4 gap-y-14 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-24 lg:[--tile:min(40vw,38rem)]">
        {featured.map((product, index) => {
          // On small screens every third product takes the full width.
          const full = index % 3 === 0;
          return (
            <div
              key={product.slug}
              data-reveal
              className={`${full ? "col-span-2" : ""} ${WIDE[index % WIDE.length]}`}
            >
              <ProductCard
                product={product}
                showDescription
                sizes={`(min-width: 64rem) 40vw, ${full ? "92vw" : "46vw"}`}
                imageClassName={`${full ? "aspect-4/5 sm:aspect-square" : "aspect-3/4"} lg:aspect-auto lg:h-(--tile)`}
              />
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
