"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import Modal from "@/components/ui/Modal";
import AppLink from "@/components/ui/AppLink";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { navigation } from "@/data/navigation";

const EASE = [0.16, 1, 0.3, 1];

export default function MobileMenu({ onClose }) {
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <Modal
      label="Menu"
      onClose={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-forest text-ivory open:flex"
    >
      <div className="flex h-(--header) shrink-0 items-center justify-between px-(--gutter)">
        <span className="font-display text-2xl tracking-[0.14em]">AURELLE</span>
        <button
          type="button"
          onClick={onClose}
          className="-mr-3 flex items-center gap-2 px-3 py-3"
        >
          Close
          <X aria-hidden size={18} strokeWidth={1.5} />
        </button>
      </div>

      <nav aria-label="Main" className="mt-auto px-(--gutter) pb-12">
        <ul>
          {navigation.map(({ label, href }, index) => (
            <li key={href} className="overflow-clip border-t border-gold/50">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.9,
                  ease: EASE,
                  delay: 0.1 + index * 0.06,
                }}
              >
                <AppLink
                  href={href}
                  className="block py-4 font-display text-[clamp(2rem,9.5vw,3.5rem)] leading-tight"
                >
                  {label}
                </AppLink>
              </motion.div>
            </li>
          ))}
        </ul>
        <ul className="flex gap-8 border-t border-gold/50 pt-6 text-lg">
          <li>
            <AppLink href="/wishlist" className="block py-2">
              Wishlist ({wishlist.count})
            </AppLink>
          </li>
          <li>
            <AppLink href="/cart" className="block py-2">
              Bag ({cart.count})
            </AppLink>
          </li>
        </ul>
      </nav>
    </Modal>
  );
}
