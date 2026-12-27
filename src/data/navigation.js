import { categories } from "./products";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/about" },
  { label: "Ingredients", href: "/#ingredients" },
];

export const shopLinks = [
  { label: "All Products", href: "/shop" },
  ...categories.map(({ id, label }) => ({
    label,
    href: `/shop?category=${id}`,
  })),
];

export const support = [
  { label: "Delivery", href: "/help#delivery" },
  { label: "Ordering", href: "/help#ordering" },
  { label: "Saved items", href: "/help#saved" },
];

// TODO: replace with Aurelle's own profile addresses.
export const social = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
];
