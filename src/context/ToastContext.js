"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useState } from "react";
import AppLink from "@/components/ui/AppLink";

const DURATION = 5000;
const ToastContext = createContext(null);

/** Returns toast({ message, action: { label, href } }). */
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [paused, setPaused] = useState(false);
  const dismiss = () => setToast(null);

  useEffect(() => {
    if (!toast || paused) return;
    const timer = setTimeout(() => setToast(null), DURATION);
    return () => clearTimeout(timer);
  }, [toast, paused]);

  return (
    <ToastContext value={(next) => setToast({ ...next, key: Date.now() })}>
      {children}
      <div
        role="status"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 sm:justify-end sm:p-6"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.key}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex w-full max-w-md items-center gap-5 bg-forest py-2 pr-2 pl-6 text-ivory"
            >
              <p className="mr-auto py-2 leading-snug">{toast.message}</p>
              {toast.action && (
                <AppLink
                  href={toast.action.href}
                  onClick={dismiss}
                  className="shrink-0 py-2 underline decoration-gold underline-offset-4"
                >
                  {toast.action.label}
                </AppLink>
              )}
              <button
                type="button"
                aria-label="Dismiss"
                onClick={dismiss}
                className="shrink-0 cursor-pointer p-3"
              >
                <X aria-hidden size={18} strokeWidth={1.5} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext>
  );
}
