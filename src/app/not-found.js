import TextLink from "@/components/ui/TextLink";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-start justify-center px-(--gutter) pt-(--header)">
      <h1 className="max-w-[14ch] font-display text-[clamp(3rem,8vw,8rem)] leading-none tracking-[-0.02em]">
        This page is not here.
      </h1>
      <TextLink href="/" className="mt-10">
        Back to the homepage
      </TextLink>
    </section>
  );
}
