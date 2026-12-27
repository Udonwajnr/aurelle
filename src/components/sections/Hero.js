"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import TextLink from "@/components/ui/TextLink";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const HEADLINE = ["Let skin", "be skin."];

/*
 * On wide screens the headline's baseline rests on the edge of the stone table
 * in the photograph (see --ledge in globals.css). Photo and text therefore
 * always move together; anything that shifts one alone breaks the alignment.
 */
export default function Hero() {
  const section = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(
            "[data-hero-image]",
            { scale: 1.05 },
            { scale: 1, duration: 2.2 },
          )
          .fromTo(
            "[data-hero-line]",
            { y: 0, yPercent: 110 },
            { yPercent: 0, duration: 1.5, stagger: 0.12 },
            0.2,
          )
          .to(
            "[data-hero-fade]",
            { opacity: 1, duration: 1.2, ease: "power2.out" },
            0.9,
          );
      });

      media.add(
        `${MOTION_OK} and (min-width: 64rem) and (min-aspect-ratio: 5/4)`,
        () => {
          gsap.to("[data-hero-stage]", {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        },
      );
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="overflow-clip pt-(--header) wide:h-svh wide:min-h-[34rem] wide:pt-0"
    >
      <div
        data-hero-stage
        className="relative flex flex-col wide:h-full wide:justify-end"
      >
        <div className="relative z-10 px-(--gutter) pt-10 wide:pt-0">
          <p
            data-hero-fade
            className="hidden max-w-[34ch] text-lg leading-relaxed wide:mb-[4svh] wide:block"
          >
            Six daily essentials to cleanse, treat and protect. Morning and
            evening, nothing extra.
          </p>
          <h1
            id="hero-title"
            className="-ml-[0.04em] font-display text-[clamp(4rem,20.5vw,11rem)] leading-[0.88] tracking-[-0.02em] wide:-mb-[0.095em] wide:text-[min(10.8vw,23svh)]"
          >
            {HEADLINE.map((line) => (
              <span key={line} className="block overflow-clip">
                <span data-hero-line className="block">
                  {line}{" "}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="relative mt-8 aspect-4/5 overflow-clip bg-beige sm:aspect-square wide:absolute wide:inset-0 wide:mt-0 wide:aspect-auto">
          <Image
            data-hero-image
            src="/images/site/portrait.jpeg"
            alt="A woman in a linen shirt leans on a stone table, holding the Aurelle Vitamin C Brightening Serum beside her face."
            fill
            loading="eager"
            fetchPriority="high"
            quality={90}
            sizes="(min-width: 64rem) and (min-aspect-ratio: 5/4) max(100vw, 180vh), 224vw"
            className="origin-bottom object-cover object-[90%_100%] wide:object-[60%_100%]"
          />
        </div>

        <div
          data-hero-fade
          className="relative z-10 flex flex-col items-start gap-6 px-(--gutter) pt-8 wide:h-(--ledge) wide:flex-row wide:items-center wide:justify-between wide:pt-0"
        >
          <p className="max-w-[34ch] text-lg leading-relaxed wide:hidden">
            Six daily essentials to cleanse, treat and protect. Morning and
            evening, nothing extra.
          </p>
          <TextLink href="#range">
            See the range
            <ArrowDown aria-hidden size={18} strokeWidth={1.5} />
          </TextLink>
          <p className="hidden wide:block">Vitamin C Brightening Serum, 30ml</p>
        </div>
      </div>
    </section>
  );
}
