"use client";

import { motion } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { lockScroll } from "@/lib/scroll";

/**
 * A native modal dialog, which provides the focus trap and Escape. Must be
 * rendered inside AnimatePresence; it is open for as long as it is mounted.
 * Focus starts on the first control, or on [data-autofocus] if there is one.
 */
export default function Modal({ label, onClose, children, ...props }) {
  const dialog = useRef(null);
  const release = useRef(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    element.querySelector("[data-autofocus]")?.focus();
    release.current = lockScroll();

    return () => {
      element.close();
      release.current();
    };
  }, []);

  return (
    <motion.dialog
      ref={dialog}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // Following a link closes the overlay. Scrolling has to be released
        // now, before the click reaches Lenis on the window.
        if (event.target.closest("a")) {
          release.current();
          onClose();
        }
      }}
      {...props}
    >
      {children}
    </motion.dialog>
  );
}
