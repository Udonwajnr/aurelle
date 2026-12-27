"use client";

import { MotionConfig } from "motion/react";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Overlays from "./Overlays";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <WishlistProvider>
          <ToastProvider>
            <Overlays>{children}</Overlays>
          </ToastProvider>
        </WishlistProvider>
      </CartProvider>
    </MotionConfig>
  );
}
