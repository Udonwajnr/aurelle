"use client";

import { Heart, Search, ShoppingBag } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useOverlay } from "@/components/providers/Overlays";
import AppLink from "@/components/ui/AppLink";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { navigation } from "@/data/navigation";
import { plural } from "@/lib/utils";
import ShopMenu from "./ShopMenu";

const ICON_BUTTON =
  "flex cursor-pointer items-center gap-1.5 p-3 transition-colors duration-300 hover:bg-beige";

function Count({ value }) {
  if (value === 0) return null;
  return <span className="text-sm leading-none tabular-nums">{value}</span>;
}

export default function Header() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  const open = useOverlay();
  const cart = useCart();
  const wishlist = useWishlist();

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${
        solid ? "border-forest/15 bg-ivory" : "border-transparent"
      }`}
    >
      <div className="flex h-(--header) items-center px-(--gutter) wide:gap-[clamp(2rem,5vw,6rem)]">
        <AppLink
          href="/"
          aria-label="Aurelle, home"
          className="mr-auto font-display text-2xl tracking-[0.14em] wide:mr-0"
        >
          AURELLE
        </AppLink>

        {/* Kept left on wide screens, clear of the face in the hero photo. */}
        <nav aria-label="Main" className="mr-6 hidden md:block wide:mr-0">
          <ul className="flex gap-6 xl:gap-9">
            {navigation.map(({ label, href }) => {
              const current = pathname === href;
              const link = (
                <AppLink
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className="group relative block py-2"
                >
                  {label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 bottom-1 h-px bg-current transition-transform duration-500 ease-settle motion-reduce:transition-none ${
                      current
                        ? ""
                        : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                    }`}
                  />
                </AppLink>
              );

              return href === "/shop" ? (
                <ShopMenu key={href}>{link}</ShopMenu>
              ) : (
                <li key={href}>{link}</li>
              );
            })}
          </ul>
        </nav>

        {/* The ivory ground keeps these legible over the model's hair. */}
        <div className="-mr-3 flex items-center bg-ivory wide:mr-0 wide:ml-auto">
          <button
            type="button"
            aria-label="Search"
            aria-haspopup="dialog"
            onClick={() => open("search")}
            className={ICON_BUTTON}
          >
            <Search aria-hidden size={20} strokeWidth={1.5} />
          </button>
          <AppLink
            href="/wishlist"
            aria-label={`Wishlist, ${plural(wishlist.count, "item")}`}
            className={`${ICON_BUTTON} max-[22rem]:hidden`}
          >
            <Heart aria-hidden size={20} strokeWidth={1.5} />
            <Count value={wishlist.count} />
          </AppLink>
          <button
            type="button"
            aria-label={`Shopping bag, ${plural(cart.count, "item")}`}
            aria-haspopup="dialog"
            onClick={() => open("bag")}
            className={ICON_BUTTON}
          >
            <ShoppingBag aria-hidden size={20} strokeWidth={1.5} />
            <Count value={cart.count} />
          </button>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => open("menu")}
            className="cursor-pointer p-3 md:hidden"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
