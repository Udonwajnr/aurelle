import RevealText from "@/components/ui/RevealText";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="relative bg-ivory px-(--gutter) py-32 wide:py-56"
    >
      <div className="wide:ml-[25%] wide:max-w-[62vw]">
        <RevealText
          as="h2"
          id="philosophy-title"
          className="font-display text-[clamp(2.25rem,5vw,5.5rem)] leading-[1.12] text-balance"
        >
          We make six things. <br />A cleanser, two
          serums, two creams and a sunscreen.
        </RevealText>
        <Reveal className="mt-10 max-w-[38ch] text-lg leading-relaxed text-pretty wide:ml-[33%] wide:mt-16">
          <p data-reveal>
            Each one has a single job and a place in the order. Learn the order
            once, and the rest of the shelf can go.
          </p>
          <p data-reveal className="mt-6">
            Skin shifts with the weather, the week and the hour. It rarely needs
            more products. It needs the right few, used every day.
          </p>
          <div data-reveal className="mt-8">
            <TextLink href="/about">Read our story</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
