"use client";

import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";
import PageTitle from "@/components/ui/PageTitle";
import TextLink from "@/components/ui/TextLink";
import { useCart } from "@/context/CartContext";
import { shippingMethods } from "@/data/store";
import { plural } from "@/lib/utils";
import CartLine from "./CartLine";
import OrderSummary from "./OrderSummary";
import Suggestions from "./Suggestions";

export default function CartView() {
  const { ready, items, count, subtotal } = useCart();
  const [estimate] = shippingMethods;

  if (!ready) return <Loading label="Loading your bag" />;

  if (count === 0) {
    return (
      <EmptyState
        title="Your bag is empty."
        text="A good place to begin is the cleanser. Everything else follows from there."
        image="/images/site/facial-cleanser-travertine.jpeg"
        action={{ label: "Go to the shop", href: "/shop" }}
      />
    );
  }

  return (
    <>
      <PageTitle title="Your bag">
        <p role="status">{plural(count, "item")}, saved on this device.</p>
      </PageTitle>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <ul className="border-b border-forest/20">
            {items.map((item) => (
              <CartLine key={item.product.slug} item={item} />
            ))}
          </ul>
          <TextLink href="/shop" className="mt-6">
            Continue shopping
          </TextLink>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-[calc(var(--header)+2rem)]">
            <OrderSummary
              subtotal={subtotal}
              shipping={estimate.price}
              shippingLabel="Estimated delivery"
            >
              <Button href="/checkout" className="mt-7 w-full">
                Go to checkout
              </Button>
            </OrderSummary>
          </div>
        </div>
      </div>
      <Suggestions />
    </>
  );
}
