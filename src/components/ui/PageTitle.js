/** Opening of an inner page: large title, with an optional note beside it. */
export default function PageTitle({ title, children }) {
  return (
    <div className="flex flex-col gap-6 pt-14 pb-12 lg:flex-row lg:items-end lg:justify-between lg:pt-24 lg:pb-16">
      <h1 className="font-display text-[clamp(3.25rem,9vw,9rem)] leading-[0.95] tracking-[-0.02em]">
        {title}
      </h1>
      {children && (
        <div className="max-w-[36ch] text-lg leading-relaxed text-pretty lg:pb-3">
          {children}
        </div>
      )}
    </div>
  );
}
