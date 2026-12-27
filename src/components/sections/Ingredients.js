import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

// Only what is printed on the packaging.
const ingredients = [
  {
    name: "Vitamin C",
    found: "In the Brightening Serum",
    text: "An antioxidant, best worn in the morning. It helps dull, uneven skin look clearer and more awake.",
    image: "/images/site/vitamin-c-detail.jpeg",
    alt: "Pale gold serum in the Vitamin C bottle, close up.",
  },
  {
    name: "Hyaluronic acid",
    found: "In both of our serums",
    text: "A water-binding molecule that skin already makes for itself. It draws moisture to the surface, so skin feels supple.",
    image: "/images/site/hyaluronic-acid-detail.jpeg",
    alt: "Pale serum glowing through the frosted Hyaluronic Acid bottle, close up.",
  },
  {
    name: "Broad spectrum SPF",
    found: "In the Daily Sunscreen",
    text: "Cover against both UVA and UVB light. It is the last thing on in the morning, and the one step never to skip.",
    image: "/images/site/full-range.jpeg",
    alt: "The cream coloured SPF 50 tube beside the Overnight Repair Cream.",
    position: "object-[89%_50%]",
    sizes: "(min-width: 64rem) 110vw, 200vw",
  },
];

/*
 * On large screens each image is sticky and spans from its own row to the last
 * one, so later images slide up and cover the earlier ones while the text
 * scrolls beside them. This is plain CSS, and falls back to a simple stack.
 */
export default function Ingredients() {
  return (
    <section
      id="ingredients"
      aria-labelledby="ingredients-title"
      className="bg-sage"
    >
      <h2 id="ingredients-title" className="sr-only">
        Ingredients
      </h2>
      <div className="lg:grid lg:grid-cols-2 lg:grid-rows-[repeat(3,auto)]">
        {ingredients.map((item, index) => (
          <div key={item.name} className="lg:contents">
            <div
              style={{ "--row": index + 1 }}
              className="h-[110vw] lg:sticky lg:top-0 lg:col-start-2 lg:row-start-(--row) lg:-row-end-1 lg:h-svh lg:self-start"
            >
              <div className="relative h-full overflow-clip bg-beige">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  quality={90}
                  sizes={item.sizes ?? "(min-width: 64rem) 50vw, 100vw"}
                  className={`object-cover ${item.position ?? ""}`}
                />
              </div>
            </div>
            <div
              style={{ "--row": index + 1 }}
              className="flex flex-col justify-center px-(--gutter) pt-10 pb-24 lg:col-start-1 lg:row-start-(--row) lg:min-h-svh lg:py-32"
            >
              <RevealText
                as="h3"
                className="font-display text-[clamp(3.25rem,7.4vw,8rem)] leading-[0.98] tracking-[-0.02em]"
              >
                {item.name}
              </RevealText>
              <Reveal className="mt-8 max-w-[36ch] text-lg leading-relaxed text-pretty lg:mt-12 lg:ml-[30%]">
                <p data-reveal>{item.text}</p>
                <p
                  data-reveal
                  className="mt-6 border-t border-forest/40 pt-4 text-base"
                >
                  {item.found}
                </p>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
