import Image from "next/image";
import Button from "./Button";

export default function EmptyState({ title, text, image, action, as: Title = "h1" }) {
  return (
    <div className="grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-6 lg:py-24">
      <div className="lg:col-span-6">
        <Title className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.98] tracking-[-0.02em] text-balance">
          {title}
        </Title>
        <p className="mt-6 max-w-[38ch] text-lg leading-relaxed">{text}</p>
        <Button href={action.href} className="mt-10">
          {action.label}
        </Button>
      </div>
      <div className="relative aspect-4/5 overflow-clip bg-beige lg:col-span-4 lg:col-start-9">
        <Image
          src={image}
          alt=""
          fill
          quality={90}
          sizes="(min-width: 64rem) 32vw, 92vw"
          className="object-cover object-[50%_80%]"
        />
      </div>
    </div>
  );
}
