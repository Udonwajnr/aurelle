/** Quiet stand-in while saved items are read from the browser. */
export default function Loading({ label = "Loading" }) {
  return (
    <div role="status" className="min-h-[60svh] py-14">
      <span className="sr-only">{label}</span>
      <div className="h-24 w-2/3 animate-pulse bg-beige motion-reduce:animate-none" />
      <div className="mt-14 h-40 animate-pulse bg-beige motion-reduce:animate-none" />
    </div>
  );
}
