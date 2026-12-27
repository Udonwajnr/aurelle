"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistButton({ product, showLabel, className = "" }) {
  const { has, add, remove } = useWishlist();
  const toast = useToast();
  const saved = has(product.slug);

  const toggle = () => {
    if (saved) {
      remove(product.slug);
      toast({ message: `${product.name} removed from your wishlist.` });
    } else {
      add(product.slug);
      toast({
        message: `${product.name} saved to your wishlist.`,
        action: { label: "View", href: "/wishlist" },
      });
    }
  };

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={toggle}
      className={`flex cursor-pointer items-center justify-center gap-3 ${className}`}
    >
      <motion.span
        initial={false}
        animate={{ scale: saved ? [1, 1.25, 1] : 1 }}
        transition={{ duration: 0.4 }}
      >
        <Heart
          aria-hidden
          size={20}
          strokeWidth={1.5}
          className={`transition-colors duration-300 ${saved ? "fill-current" : "fill-transparent"}`}
        />
      </motion.span>
      {showLabel && (saved ? "Saved to wishlist" : "Save to wishlist")}
    </button>
  );
}
