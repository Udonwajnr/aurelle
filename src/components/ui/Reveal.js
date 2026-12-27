"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Staggers in every [data-reveal] element inside it as each one is reached. */
export default function Reveal({ children, ...props }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const targets = gsap.utils.toArray("[data-reveal]", ref.current);
        gsap.set(targets, { opacity: 0, y: 48 });

        ScrollTrigger.batch(targets, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 1.1,
              stagger: 0.12,
              ease: "expo.out",
              clearProps: "transform,opacity",
            }),
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
