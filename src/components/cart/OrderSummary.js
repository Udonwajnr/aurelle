import SamplePriceNote from "@/components/ui/SamplePriceNote";
import { formatPrice } from "@/lib/utils";

/** Amounts in pence. `children` sits under the total. */
export default function OrderSummary({
  subtotal,
  shipping,
  shippingLabel = "Delivery",
  before,
  children,
}) {
  const row = "flex justify-between gap-6 py-2";

  return (
    <section aria-label="Order summary" className="bg-beige p-6 sm:p-8">
      <h2 className="font-display text-3xl">Order summary</h2>
      {before}
      <dl className="mt-5 tabular-nums">
        <div className={row}>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className={row}>
          <dt>{shippingLabel}</dt>
          <dd>{formatPrice(shipping)}</dd>
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-6 border-t border-forest/40 pt-4 text-2xl">
          <dt className="font-display">Total</dt>
          <dd aria-live="polite">{formatPrice(subtotal + shipping)}</dd>
        </div>
      </dl>
      {children}
      <SamplePriceNote className="mt-5" />
    </section>
  );
}
