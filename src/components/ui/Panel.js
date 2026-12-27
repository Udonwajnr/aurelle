"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import Modal from "./Modal";

/** Side panel used for the bag, search and product details. */
export default function Panel({ title, onClose, children }) {
  return (
    <Modal
      label={title}
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none justify-end overflow-clip bg-transparent text-forest open:flex"
    >
      <motion.div
        aria-hidden
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-forest/50"
      />
      <motion.div
        data-lenis-prevent
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto overscroll-contain bg-ivory px-6 pb-8 sm:px-10"
      >
        <div className="sticky top-0 z-10 -mx-6 flex shrink-0 items-center justify-between bg-ivory px-6 py-4 sm:-mx-10 sm:px-10">
          <p className="font-display text-2xl">{title}</p>
          <button
            type="button"
            onClick={onClose}
            className="-mr-3 flex items-center gap-2 p-3"
          >
            Close
            <X aria-hidden size={18} strokeWidth={1.5} />
          </button>
        </div>
        {children}
      </motion.div>
    </Modal>
  );
}
