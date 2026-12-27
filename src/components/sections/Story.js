import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

export default function Story() {
  return (
    <section aria-labelledby="story-title" className="bg-beige">
      <ParallaxImage
        src="/images/site/full-range.jpeg"
        alt="All six Aurelle products arranged on and around a travertine block in low sunlight."
        sizes="(min-width: 64rem) 100vw, 200vw"
        quality={90}
        className="aspect-4/5 sm:aspect-3/2 lg:aspect-[2.1]"
        imageClassName="object-[72%_50%]"
      />
      <div className="grid gap-10 px-(--gutter) py-24 lg:grid-cols-12 lg:gap-6 wide:py-40">
        <RevealText
          as="h2"
          id="story-title"
          className="font-display text-[clamp(3rem,8vw,8.5rem)] leading-none tracking-[-0.02em] lg:col-span-7"
        >
          Made as a set.
        </RevealText>
        <Reveal className="max-w-[42ch] text-lg leading-relaxed text-pretty lg:col-span-4 lg:col-start-9 lg:pt-4">
          <p data-reveal>
            Most shelves are built one impulse at a time. Aurelle began from the
            other end: the whole routine first, then only the products it needed.
          </p>
          <p data-reveal className="mt-6">
            Sage and green glass for what treats and softens. A pale tube for the
            sun. One dark jar, for the night.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
