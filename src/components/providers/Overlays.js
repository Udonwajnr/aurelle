"use client";

import { AnimatePresence } from "motion/react";
import { createContext, useContext, useRef, useState } from "react";
import BagPanel from "@/components/overlays/BagPanel";
import MobileMenu from "@/components/overlays/MobileMenu";
import SearchPanel from "@/components/overlays/SearchPanel";

const OverlayContext = createContext(null);

/** Returns open(name), where name is "menu", "search" or "bag". */
export const useOverlay = () => useContext(OverlayContext);

/** Owns the menu and side panels, so only one is ever open. */
export default function Overlays({ children }) {
  const [active, setActive] = useState(null);
  const opener = useRef(null);

  const open = (name) => {
    opener.current = document.activeElement;
    setActive(name);
  };
  const close = () => setActive(null);

  return (
    <>
      <OverlayContext value={open}>{children}</OverlayContext>

      <AnimatePresence
        onExitComplete={() => {
          if (!active) opener.current?.focus({ preventScroll: true });
        }}
      >
        {active === "menu" && <MobileMenu key="menu" onClose={close} />}
        {active === "search" && <SearchPanel key="search" onClose={close} />}
        {active === "bag" && <BagPanel key="bag" onClose={close} />}
      </AnimatePresence>
    </>
  );
}
