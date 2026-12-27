"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

let visited = false;

/** Fades each page in after navigation. The first page load is left alone. */
export default function Template({ children }) {
  const ref = useRef(null);

  useGSAP(() => {
    if (visited) {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(ref.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "opacity",
        });
      });
    }
    visited = true;
  });

  return <div ref={ref}>{children}</div>;
}
