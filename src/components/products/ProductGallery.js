"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images }) {
  const [current, setCurrent] = useState(0);

  return (
    <div className="flex flex-col gap-4 sm:flex-row-reverse">
      <div className="relative aspect-4/5 grow overflow-clip bg-beige">
        {images.map(({ src, alt }, index) => (
          <motion.div
            key={src}
            initial={false}
            animate={{
              opacity: index === current ? 1 : 0,
              scale: index === current ? 1 : 1.04,
            }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden={index !== current}
            className="absolute inset-0"
          >
            <Image
              src={src}
              alt={alt}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              quality={90}
              sizes="(min-width: 64rem) 46vw, 92vw"
              className="object-cover object-[50%_80%]"
            />
          </motion.div>
        ))}
      </div>
      <div
        role="group"
        aria-label="Product photos"
        className="flex gap-3 sm:w-20 sm:shrink-0 sm:flex-col"
      >
        {images.map(({ src, alt }, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${index + 1}: ${alt}`}
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
            className="relative aspect-4/5 w-20 cursor-pointer overflow-clip bg-beige"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="80px"
              className={`object-cover transition-opacity duration-300 hover:opacity-100 ${index === current ? "" : "opacity-70"}`}
            />
            <span
              aria-hidden
              className={`absolute inset-x-0 bottom-0 h-1 origin-left bg-forest transition-transform duration-500 ease-settle motion-reduce:transition-none ${index === current ? "" : "scale-x-0"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
