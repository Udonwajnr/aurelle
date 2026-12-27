import { products } from "@/data/products";
import { SITE_URL } from "@/data/store";

export default function sitemap() {
  const paths = [
    "",
    "/shop",
    "/about",
    "/help",
    ...products.map(({ slug }) => `/products/${slug}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
