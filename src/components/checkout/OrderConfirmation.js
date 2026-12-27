"use client";

import OrderSummary from "@/components/cart/OrderSummary";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";
import { countryName } from "@/lib/checkout";
import { orderStore } from "@/lib/orders";
import OrderLines from "./OrderLines";

export default function OrderConfirmation() {
  const order = orderStore.useValue();

  if (order === undefined) return <Loading label="Loading your order" />;

  if (order === null) {
    return (
      <EmptyState
        title="No order to show."
        text="Demo orders are only kept until the browser tab is closed."
        image="/images/site/overnight-cream.jpeg"
        action={{ label: "Go to the shop", href: "/shop" }}
      />
    );
  }

  const { details, shipping, payment } = order;
  const address = [
    details.address,
    details.city,
    details.state,
    details.postalCode,
    countryName(details.country),
  ].filter(Boolean);
  const facts = [
    ["Contact", [details.name, details.email, details.phone]],
    ["Delivering to", address],
    ["Delivery", [shipping.label, shipping.detail]],
    ["Payment", [payment.label, "Not charged: this is a demo order"]],
  ];

  return (
    <div className="grid gap-14 pt-14 lg:grid-cols-12 lg:gap-6 lg:pt-24">
      <div className="lg:col-span-7">
        <h1 className="font-display text-[clamp(3.25rem,8vw,8rem)] leading-[0.95] tracking-[-0.02em]">
          Thank you, <span className="break-words">{details.name.trim().split(/\s+/)[0]}</span>.
        </h1>
        <p className="mt-8 max-w-[46ch] text-lg leading-relaxed">
          Your demo order is complete. Nothing has been charged, no email has
          been sent and nothing will be delivered. This is how the page will
          look once the shop opens.
        </p>
        <p className="mt-8 inline-block bg-sage px-5 py-3 text-lg">
          Demo reference{" "}
          <strong className="tracking-wide">{order.reference}</strong>
        </p>
        <dl className="mt-12 grid gap-x-6 border-b border-forest/20 sm:grid-cols-2">
          {facts.map(([term, lines]) => (
            <div key={term} className="border-t border-forest/20 py-6">
              <dt className="font-display text-xl">{term}</dt>
              {lines.map((line, index) => (
                <dd key={index} className="mt-1 break-words">
                  {line}
                </dd>
              ))}
            </div>
          ))}
        </dl>
        <Button href="/shop" className="mt-10">
          Continue shopping
        </Button>
      </div>
      <div className="lg:col-span-4 lg:col-start-9">
        <OrderSummary
          subtotal={order.subtotal}
          shipping={shipping.price}
          shippingLabel={shipping.label}
          before={<OrderLines lines={order.lines} />}
        />
      </div>
    </div>
  );
}
