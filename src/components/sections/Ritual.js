"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { getProduct, products } from "@/data/products";
import { ritual } from "@/data/ritual";

const EASE = [0.16, 1, 0.3, 1];

export default function Ritual() {
  const [time, setTime] = useState(ritual[0].id);
  const [current, setCurrent] = useState(ritual[0].steps[0]);
  const evening = time === "evening";

  return (
    <section
      id="ritual"
      aria-labelledby="ritual-title"
      className={`px-(--gutter) py-28 transition-colors duration-1000 motion-reduce:transition-none wide:py-44 ${
        evening ? "bg-forest text-ivory" : "bg-ivory text-forest"
      }`}
    >
      <h2 id="ritual-title" className="sr-only">
        The skincare ritual
      </h2>
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div
          data-reveal
          role="group"
          aria-label="Time of day"
          className="flex flex-wrap gap-x-[0.4em] pb-[0.1em] font-display text-[clamp(3rem,10vw,10rem)] leading-[1.05] tracking-[-0.02em] lg:col-span-12 lg:mb-8"
        >
          {ritual.map(({ id, label, steps }) => (
            <button
              key={id}
              type="button"
              aria-pressed={time === id}
              onClick={() => {
                setTime(id);
                setCurrent(steps[0]);
              }}
              className={`relative cursor-pointer transition-opacity duration-500 ${
                time === id ? "" : "opacity-60 hover:opacity-100"
              }`}
            >
              {label}
              {time === id && (
                <motion.span
                  layoutId="ritual-rule"
                  aria-hidden
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute inset-x-0 -bottom-[0.1em] h-0.5 bg-gold"
                />
              )}
            </button>
          ))}
        </div>

        <div
          data-reveal
          className="relative aspect-4/5 overflow-clip bg-beige lg:col-span-5"
        >
          {products.map(({ slug, images }) => (
            <motion.div
              key={slug}
              initial={false}
              animate={{
                opacity: current === slug ? 1 : 0,
                scale: current === slug ? 1 : 1.06,
              }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={images[0].src}
                quality={90}
                alt=""
                fill
                sizes="(min-width: 64rem) 40vw, 92vw"
                className="object-cover object-[50%_80%]"
              />
            </motion.div>
          ))}
        </div>

        {/* Both lists share one cell, so switching never changes the height. */}
        <div data-reveal className="grid lg:col-span-6 lg:col-start-7">
          {ritual.map(({ id, label, steps }) => (
            <motion.ol
              key={id}
              aria-label={`${label} routine`}
              initial={false}
              animate={{
                opacity: time === id ? 1 : 0,
                y: time === id ? 0 : 24,
              }}
              transition={{ duration: 0.7, ease: EASE }}
              inert={time !== id}
              className={`col-start-1 row-start-1 ${time === id ? "" : "pointer-events-none"}`}
            >
              {steps.map((slug, index) => {
                const product = getProduct(slug);
                const active = current === slug;

                return (
                  <li key={slug} className="border-t border-current/25">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCurrent(slug)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setCurrent(slug);
                      }}
                      onFocus={() => setCurrent(slug)}
                      className="relative grid w-full cursor-pointer grid-cols-[2.5rem_1fr] py-6 text-left lg:grid-cols-[4rem_1fr] lg:py-7"
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-gold transition-transform duration-700 ease-settle motion-reduce:transition-none ${
                          active ? "" : "scale-x-0"
                        }`}
                      />
                      <span className="font-display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block font-display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight">
                          {product.name}
                        </span>
                        <span className="mt-2 block max-w-[44ch] leading-relaxed">
                          {product.use}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </motion.ol>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
