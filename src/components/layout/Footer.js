import AppLink from "@/components/ui/AppLink";
import TextLink from "@/components/ui/TextLink";
import { navigation, social, support } from "@/data/navigation";

const columns = [
  { title: "Explore", links: navigation },
  { title: "Support", links: support },
  { title: "Follow", links: social },
];

export default function Footer() {
  return (
    <footer className="overflow-clip bg-forest px-(--gutter) pt-24 pb-8 text-ivory">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <p className="max-w-[22ch] font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-tight">
            Six daily essentials, morning and evening.
          </p>
          <TextLink href="/#newsletter" className="mt-6">
            Join the list for new releases
          </TextLink>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="font-display text-xl text-gold">{title}</p>
              <ul className="mt-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <AppLink
                      href={href}
                      className="inline-block py-1.5 decoration-gold underline-offset-4 hover:underline"
                    >
                      {label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <p
        aria-hidden
        className="mt-20 font-display text-[23.4vw] leading-[0.85] whitespace-nowrap lg:mt-28"
      >
        AURELLE
      </p>
      <p className="mt-8 border-t border-ivory/25 pt-6">
        © 2026 Aurelle. All rights reserved.
      </p>
    </footer>
  );
}
