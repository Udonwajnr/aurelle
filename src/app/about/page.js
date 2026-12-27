import Image from "next/image";
import Button from "@/components/ui/Button";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import TextLink from "@/components/ui/TextLink";

export const metadata = {
  title: "Our Story",
  description:
    "Why Aurelle makes six products, and how each one earns its place.",
};

const DISPLAY =
  "font-display text-[clamp(2.75rem,6.6vw,7.5rem)] leading-none tracking-[-0.02em]";

const approach = [
  {
    title: "Cleanse",
    text: "Take the day off, gently. Everything after this works better on clean skin.",
  },
  {
    title: "Treat",
    text: "One serum at a time. Vitamin C in the morning, hyaluronic acid at night.",
  },
  {
    title: "Protect",
    text: "Cream to soften, then SPF by day. At night, something richer and nothing else.",
  },
];

const commitments = [
  "We say what a product is for, and stop there.",
  "We name each formula after what matters in it.",
  "We would rather you finished one bottle than started three.",
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip pt-(--header)">
      <section className="grid gap-10 px-(--gutter) pt-14 pb-24 lg:grid-cols-12 lg:gap-6 lg:pt-20 wide:pb-40">
        <h1 className="relative z-10 font-display text-[clamp(3.5rem,11vw,12rem)] leading-[0.92] tracking-[-0.02em] lg:col-span-12 lg:row-start-1">
          Fewer things, <br />
          made to be used.
        </h1>
        <p className="max-w-[36ch] text-xl leading-relaxed text-pretty lg:col-span-4 lg:row-start-2 lg:self-end">
          Aurelle is a skincare range of six. Not a first collection, or a
          starting point. Six is the idea.
        </p>
        <ParallaxImage
          src="/images/site/portrait.jpeg"
          alt="A woman in a linen shirt holding the Vitamin C Brightening Serum beside her face."
          loading="eager"
          quality={90}
          sizes="(min-width: 64rem) 75vw, 170vw"
          className="aspect-4/5 sm:aspect-4/3 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:-mt-[min(calc(1.5rem+1.3vw),2.92rem)]"
          imageClassName="object-[85%_50%]"
        />
      </section>

      <section
        aria-labelledby="philosophy-title"
        className="bg-forest px-(--gutter) py-28 text-ivory wide:py-44"
      >
        <h2 id="philosophy-title" className="font-display text-2xl text-gold">
          Our philosophy
        </h2>
        <RevealText className="mt-8 max-w-[24ch] font-display text-[clamp(2.25rem,5.4vw,6rem)] leading-[1.1] lg:ml-[16%]">
          Good skin is mostly habit. A routine short enough to keep will do more
          than a long one you abandon.
        </RevealText>
      </section>

      <section
        aria-labelledby="approach-title"
        className="grid gap-14 px-(--gutter) py-28 lg:grid-cols-12 lg:gap-6 wide:py-44"
      >
        <RevealText
          as="h2"
          id="approach-title"
          className={`${DISPLAY} lg:col-span-5 lg:sticky lg:top-32 lg:self-start`}
        >
          Three moves, in order.
        </RevealText>
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <ol>
            {approach.map(({ title, text }) => (
              <li
                key={title}
                data-reveal
                className="border-t border-forest/20 py-10 sm:grid sm:grid-cols-2 sm:gap-6"
              >
                <h3 className="font-display text-4xl lg:text-5xl">{title}</h3>
                <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-pretty">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section
        aria-labelledby="formulation-title"
        className="bg-sage lg:grid lg:grid-cols-12"
      >
        <div className="relative aspect-4/5 overflow-clip lg:col-span-5 lg:aspect-auto lg:min-h-[44rem]">
          <Image
            src="/images/site/vitamin-c-detail.jpeg"
            alt="Pale gold serum in the clear glass Vitamin C bottle."
            fill
            quality={90}
            sizes="(min-width: 64rem) 42vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-(--gutter) py-20 lg:col-span-7 lg:py-32 lg:pl-[8vw]">
          <RevealText as="h2" id="formulation-title" className={DISPLAY}>
            Named, not hidden.
          </RevealText>
          <Reveal className="mt-10 max-w-[42ch] text-lg leading-relaxed text-pretty">
            <p data-reveal>
              If an ingredient is the reason to buy something, it belongs on the
              front. Vitamin C. Hyaluronic acid. SPF 50. You should not need a
              chemistry degree to know what you are holding.
            </p>
            <p data-reveal className="mt-6">
              Textures are chosen to layer. Serums are light, creams settle, and
              sunscreen goes over the top.
            </p>
            <div data-reveal className="mt-8">
              <TextLink href="/#ingredients">Look at the ingredients</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="commitment-title"
        className="px-(--gutter) py-28 wide:py-44"
      >
        <h2 id="commitment-title" className="font-display text-2xl">
          What you can expect from us
        </h2>
        <Reveal className="mt-10">
          {commitments.map((line, index) => (
            <p
              key={line}
              data-reveal
              style={{ "--indent": `${index * 9}%` }}
              className="max-w-[26ch] py-4 text-balance font-display text-[clamp(1.75rem,3.8vw,4rem)] leading-[1.15] lg:ml-(--indent)"
            >
              {line}
            </p>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="collection-title" className="bg-beige">
        <ParallaxImage
          src="/images/site/full-range.jpeg"
          alt="All six Aurelle products on and around a travertine block."
          quality={90}
          sizes="(min-width: 64rem) 70vw, 180vw"
          className="aspect-square sm:aspect-3/2 lg:ml-auto lg:aspect-[1.9] lg:w-[72vw]"
          imageClassName="object-[60%_50%]"
        />
        <div className="flex flex-col items-start gap-8 px-(--gutter) pt-14 pb-24 lg:flex-row lg:items-end lg:justify-between wide:pb-32">
          <RevealText
            as="h2"
            id="collection-title"
            className={`${DISPLAY} relative lg:-mt-[9vw] lg:max-w-[26vw]`}
          >
            The whole shelf.
          </RevealText>
          <Button href="/shop">Shop the collection</Button>
        </div>
      </section>
    </div>
  );
}
