import Image from "next/image";
import { notFound } from "next/navigation";
import BuyBar from "@/components/products/BuyBar";
import ProductCard from "@/components/products/ProductCard";
import ProductGallery from "@/components/products/ProductGallery";
import PurchaseForm from "@/components/products/PurchaseForm";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import SamplePriceNote from "@/components/ui/SamplePriceNote";
import { getCategory, getProduct, products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

// Every real product is prerendered. Waiting here, rather than streaming, lets
// an unknown address answer with a proper 404 status.
export const instant = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const product = getProduct((await params).slug);
  if (!product) return { title: "Page not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.images[0].src],
    },
  };
}

export default async function ProductPage({ params }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const evening = product.when.startsWith("Evening");
  const closeUp = product.images.at(-1);

  return (
    <article className="pt-(--header)">
      <div className="px-(--gutter)">
        <Breadcrumbs
          trail={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: category.label, href: `/shop?category=${category.id}` },
            { label: product.name },
          ]}
        />

        <div className="grid gap-10 pb-24 lg:grid-cols-12 lg:gap-6 wide:pb-36">
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="lg:sticky lg:top-[calc(var(--header)+2rem)]">
              <h1 className="font-display text-[clamp(2.75rem,4.8vw,5rem)] leading-none tracking-[-0.02em] text-balance">
                {product.name}
              </h1>
              <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-pretty">
                {product.description}
              </p>
              <p className="mt-8 mb-6 flex items-baseline justify-between border-y border-forest/20 py-5">
                <span className="font-display text-3xl">
                  {formatPrice(product.price)}
                </span>
                <span>{product.size}</span>
              </p>
              <div id="purchase">
                <PurchaseForm product={product} />
              </div>
              <SamplePriceNote className="mt-5" />
            </div>
          </div>
        </div>
      </div>

      <section
        aria-label="About this product"
        className="grid gap-14 border-t border-forest/20 px-(--gutter) py-24 lg:grid-cols-12 lg:gap-6 wide:py-36"
      >
        <RevealText className="font-display text-[clamp(1.75rem,3vw,3rem)] leading-[1.25] text-pretty lg:col-span-7">
          {product.fullDescription}
        </RevealText>
        <Reveal className="space-y-12 lg:col-span-4 lg:col-start-9">
          <div data-reveal>
            <h2 className="font-display text-2xl">Benefits</h2>
            <ul className="mt-4 border-b border-forest/20">
              {product.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="border-t border-forest/20 py-3.5 leading-relaxed"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h2 className="font-display text-2xl">Ingredients</h2>
            {product.ingredients.length > 0 && (
              <p className="mt-4 text-lg">
                Made with {new Intl.ListFormat("en-GB").format(product.ingredients)}
                .
              </p>
            )}
            <p className="mt-3 leading-relaxed">
              Always read the full ingredient list on the pack before use,
              especially if your skin is sensitive.
            </p>
          </div>
        </Reveal>
      </section>

      <section
        aria-labelledby="use-title"
        className={`grid lg:grid-cols-2 ${evening ? "bg-forest text-ivory" : "bg-sage"}`}
      >
        <div className="relative aspect-square overflow-clip lg:order-2 lg:aspect-auto lg:min-h-[38rem]">
          <Image
            src={closeUp.src}
            alt=""
            fill
            quality={90}
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-(--gutter) py-20 lg:py-28">
          <RevealText
            as="h2"
            id="use-title"
            className="font-display text-[clamp(3rem,6.4vw,7rem)] leading-none tracking-[-0.02em]"
          >
            How to use
          </RevealText>
          <Reveal className="mt-10 max-w-[36ch] text-lg leading-relaxed lg:ml-[20%]">
            <p data-reveal>{product.use}</p>
            <p data-reveal className="mt-6 border-t border-current/40 pt-4">
              {product.when}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="related-title"
        className="px-(--gutter) py-24 wide:py-36"
      >
        <h2
          id="related-title"
          className="mb-12 font-display text-[clamp(2.25rem,5vw,5rem)] leading-none tracking-[-0.02em]"
        >
          Good company
        </h2>
        <Reveal className="grid grid-cols-2 gap-x-4 gap-y-14 lg:grid-cols-3 lg:gap-x-6">
          {product.related.map((slug, index) => (
            <div
              key={slug}
              data-reveal
              className={index === 2 ? "max-lg:hidden" : ""}
            >
              <ProductCard
                product={getProduct(slug)}
                sizes="(min-width: 64rem) 30vw, 46vw"
              />
            </div>
          ))}
        </Reveal>
      </section>

      <BuyBar product={product} formId="purchase" />
    </article>
  );
}
