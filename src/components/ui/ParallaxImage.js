"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * An image that drifts slightly inside its frame while scrolling. The image is
 * 12% taller than the frame, so the travel never exposes an edge.
 */
export default function ParallaxImage({
  className = "",
  imageClassName = "",
  alt,
  ...image
}) {
  const frame = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: frame.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={`relative overflow-clip bg-beige ${className}`}>
      <div data-parallax className="absolute inset-x-0 -inset-y-[6%]">
        <Image
          alt={alt}
          fill
          className={`object-cover ${imageClassName}`}
          {...image}
        />
      </div>
    </div>
  );
}
