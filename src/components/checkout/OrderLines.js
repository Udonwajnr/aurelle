import Image from "next/image";
import { getProduct } from "@/data/products";
import { formatPrice } from "@/lib/utils";

/** Read-only list of { slug, quantity, total }. */
export default function OrderLines({ lines }) {
  return (
    <ul className="mt-6 border-b border-forest/40">
      {lines.map(({ slug, quantity, total }) => {
        const product = getProduct(slug);
        return (
          <li
            key={slug}
            className="grid grid-cols-[4rem_1fr_auto] gap-4 border-t border-forest/40 py-4"
          >
            <span className="relative aspect-4/5 overflow-clip bg-ivory">
              <Image
                src={product.images[0].src}
                alt=""
                fill
                sizes="64px"
                className="object-cover object-[50%_80%]"
              />
            </span>
            <span>
              <span className="block font-display text-lg leading-snug">
                {product.name}
              </span>
              <span className="mt-1 block">
                {product.size}, quantity {quantity}
              </span>
            </span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </li>
        );
      })}
    </ul>
  );
}
