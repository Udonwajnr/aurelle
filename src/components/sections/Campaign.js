import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import TextLink from "@/components/ui/TextLink";

/*
 * On wide screens the headline sits in the patch of light on the wall, above
 * the products. The picture stays inside the page margins, close to its real
 * size, so it is never stretched soft.
 */
export default function Campaign() {
  return (
    <section
      aria-labelledby="campaign-title"
      className="bg-beige wide:px-(--gutter) wide:py-(--gutter)"
    >
      <div className="relative mx-auto max-w-[100rem]">
        <ParallaxImage
          src="/images/site/model-with-range.jpeg"
          alt="The Aurelle model resting her chin on her hand beside all six products on travertine steps."
          sizes="(min-width: 64rem) 96vw, 170vw"
          quality={90}
          className="aspect-4/5 sm:aspect-4/3 wide:aspect-[1.85]"
          imageClassName="object-[44%_50%]"
        />
        <div className="px-(--gutter) pt-10 wide:absolute wide:top-[7%] wide:left-[60.5%] wide:p-0">
          <RevealText
            as="h2"
            id="campaign-title"
            className="font-display text-[clamp(3.75rem,8vw,8.75rem)] leading-[0.95] tracking-[-0.02em]"
          >
            Bare is <br />
            the look.
          </RevealText>
        </div>
      </div>
      <Reveal className="mx-auto flex max-w-[100rem] flex-col items-start gap-5 px-(--gutter) pt-8 pb-24 text-lg wide:flex-row wide:items-center wide:justify-between wide:px-0 wide:pb-10">
        <p data-reveal className="max-w-[34ch] leading-relaxed wide:max-w-none">
          Skin that shows itself: lines, freckles, daylight and all.
        </p>
        <div data-reveal>
          <TextLink href="/shop">Shop the collection</TextLink>
        </div>
      </Reveal>
    </section>
  );
}
