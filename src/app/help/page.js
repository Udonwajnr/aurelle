import PageTitle from "@/components/ui/PageTitle";
import SamplePriceNote from "@/components/ui/SamplePriceNote";
import { MAX_QUANTITY, shippingMethods } from "@/data/store";
import { formatPrice } from "@/lib/utils";

export const metadata = {
  title: "Help",
  description: "Delivery, ordering and saved items at Aurelle.",
};

const SECTION =
  "grid gap-5 border-t border-forest/20 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16";
const TITLE = "font-display text-4xl lg:col-span-5";
const BODY =
  "max-w-[54ch] space-y-4 text-lg leading-relaxed lg:col-span-6 lg:col-start-7";

export default function HelpPage() {
  return (
    <div className="px-(--gutter) pt-(--header) pb-28 wide:pb-40">
      <PageTitle title="Help" />
      <section id="delivery" className={SECTION}>
        <h2 className={TITLE}>Delivery</h2>
        <div className={BODY}>
          {shippingMethods.map(({ id, label, detail, price }) => (
            <p key={id}>
              {label}: {detail.toLowerCase()}, {formatPrice(price)}.
            </p>
          ))}
          <p>You choose between them at checkout.</p>
          <SamplePriceNote />
        </div>
      </section>
      <section id="ordering" className={SECTION}>
        <h2 className={TITLE}>Ordering</h2>
        <div className={BODY}>
          <p>
            The shop is a demonstration for now. You can go all the way through
            checkout, but no payment is taken and nothing is sent.
          </p>
          <p>A bag can hold up to {MAX_QUANTITY} of each product.</p>
        </div>
      </section>
      <section id="saved" className={SECTION}>
        <h2 className={TITLE}>Saved items</h2>
        <div className={BODY}>
          <p>
            Your bag and wishlist are kept in this browser, on this device. They
            will still be here when you come back, but they will not follow you
            to another device.
          </p>
          <p>Clearing your browser data clears them too.</p>
        </div>
      </section>
    </div>
  );
}
