"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import AppLink from "@/components/ui/AppLink";
import { shopLinks } from "@/data/navigation";

/** Shop link with a category menu: opens on hover, or from the arrow button. */
export default function ShopMenu({ children }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <li
      className="relative flex items-center"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      {children}
      <button
        type="button"
        aria-label="Shop categories"
        aria-expanded={open}
        aria-controls="shop-menu"
        onClick={() => setOpen((value) => !value)}
        className="-mr-2 cursor-pointer p-2"
      >
        <ChevronDown
          aria-hidden
          size={16}
          strokeWidth={1.5}
          className={`transition-transform duration-500 ease-settle motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="shop-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full -left-6 pt-3"
          >
            <div className="grid w-[30rem] grid-cols-[1fr_11rem] border border-forest/15 bg-ivory">
              <ul className="px-6 py-6">
                {shopLinks.map(({ label, href }) => (
                  <li key={href}>
                    <AppLink
                      href={href}
                      onClick={close}
                      className="block py-1.5 font-display text-2xl decoration-gold decoration-2 underline-offset-8 hover:underline"
                    >
                      {label}
                    </AppLink>
                  </li>
                ))}
              </ul>
              <div className="relative bg-beige">
                <Image
                  src="/images/site/vitamin-c-serum.jpeg"
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover object-[50%_70%]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
