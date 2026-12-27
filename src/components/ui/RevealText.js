"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/** Raises text line by line as it enters the viewport. */
export default function RevealText({ as: Tag = "p", children, ...props }) {
  const ref = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        linesClass: "reveal-line",
        aria: "none",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 125,
            duration: 1.2,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
          }),
      });

      return () => split.revert();
    });
  });

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  );
}
