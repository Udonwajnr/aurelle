"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import OrderSummary from "@/components/cart/OrderSummary";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";
import PageTitle from "@/components/ui/PageTitle";
import TextLink from "@/components/ui/TextLink";
import { useCart } from "@/context/CartContext";
import { paymentMethods, shippingMethods } from "@/data/store";
import {
  countries,
  emptyDetails,
  isRequired,
  validateDetails,
  validateField,
} from "@/lib/checkout";
import { placeOrder } from "@/lib/orders";
import { plural } from "@/lib/utils";
import Field from "./Field";
import OrderLines from "./OrderLines";
import RadioCards from "./RadioCards";

const SECTION_TITLE = "mb-6 font-display text-3xl";

export default function CheckoutForm() {
  const router = useRouter();
  const { ready, items, count, subtotal, clear } = useCart();
  const form = useRef(null);
  const [details, setDetails] = useState(emptyDetails);
  const [errors, setErrors] = useState({});
  const [shippingId, setShippingId] = useState(shippingMethods[0].id);
  const [paymentId, setPaymentId] = useState(paymentMethods[0].id);
  // idle, placing, placed or failed
  const [status, setStatus] = useState("idle");

  // Next.js keeps this page alive in the background after leaving it, so a
  // finished checkout has to be reset by hand.
  useLayoutEffect(() => () => setStatus("idle"), []);

  const shipping = shippingMethods.find(({ id }) => id === shippingId);
  const errorCount = Object.keys(errors).length;

  function change(field, value) {
    const next = { ...details, [field]: value };
    setDetails(next);
    // Once a message is showing, update it while the person types. A new
    // country can also change which other fields are required.
    setErrors((current) =>
      Object.fromEntries(
        Object.keys(current)
          .map((name) => [name, validateField(name, next)])
          .filter(([, message]) => message),
      ),
    );
  }

  function check(field) {
    if (!details[field]) return;
    const message = validateField(field, details);
    if (message) setErrors((current) => ({ ...current, [field]: message }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "placing" || count === 0) return;

    const problems = validateDetails(details);
    setErrors(problems);
    const [first] = Object.keys(problems);
    if (first) {
      form.current.elements[first].focus();
      return;
    }

    setStatus("placing");
    try {
      await placeOrder({
        details,
        shipping,
        payment: paymentMethods.find(({ id }) => id === paymentId),
        items,
      });
    } catch {
      setStatus("failed");
      return;
    }
    // The bag is only emptied once the order exists.
    setStatus("placed");
    clear();
    router.push("/order-confirmation");
  }

  if (!ready) return <Loading label="Loading checkout" />;
  if (status === "placed") return <Loading label="Opening your order" />;

  if (count === 0) {
    return (
      <EmptyState
        title="Nothing to check out."
        text="Your bag is empty. Add something first, then come back here."
        image="/images/site/daily-cream.jpeg"
        action={{ label: "Go to the shop", href: "/shop" }}
      />
    );
  }

  const field = (name, label, props) => (
    <Field
      name={name}
      label={label}
      value={details[name]}
      error={errors[name]}
      required={isRequired(name, details.country)}
      onChange={change}
      onBlur={check}
      {...props}
    />
  );

  return (
    <>
      <PageTitle title="Checkout">
        <p>
          This is a demonstration. No payment is taken and nothing will be
          delivered.
        </p>
      </PageTitle>
      <form
        ref={form}
        noValidate
        onSubmit={handleSubmit}
        className="grid gap-14 lg:grid-cols-12 lg:gap-6"
      >
        <div className="space-y-16 lg:col-span-7">
          <section aria-labelledby="contact-title">
            <h2 id="contact-title" className={SECTION_TITLE}>
              Contact
            </h2>
            <p className="-mt-3 mb-6">
              Fields marked{" "}
              <span aria-hidden className="text-clay">
                *
              </span>
              <span className="sr-only">as required</span> are required.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {field("name", "Full name", {
                autoComplete: "name",
                className: "sm:col-span-2",
              })}
              {field("email", "Email address", {
                type: "email",
                autoComplete: "email",
              })}
              {field("phone", "Phone number", {
                type: "tel",
                autoComplete: "tel",
              })}
            </div>
          </section>

          <section aria-labelledby="address-title">
            <h2 id="address-title" className={SECTION_TITLE}>
              Delivery address
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {field("country", "Country", {
                options: countries,
                autoComplete: "country",
                className: "sm:col-span-2",
              })}
              {field("address", "Address", {
                autoComplete: "street-address",
                className: "sm:col-span-2",
              })}
              {field("city", "Town or city", {
                autoComplete: "address-level2",
              })}
              {field("state", "State or region", {
                autoComplete: "address-level1",
              })}
              {field("postalCode", "Postal code", {
                autoComplete: "postal-code",
              })}
            </div>
          </section>

          <section aria-labelledby="shipping-title">
            <h2 id="shipping-title" className={SECTION_TITLE}>
              Delivery method
            </h2>
            <RadioCards
              name="shipping"
              legend="Delivery method"
              options={shippingMethods}
              value={shippingId}
              onChange={setShippingId}
            />
          </section>

          <section aria-labelledby="payment-title">
            <h2 id="payment-title" className={SECTION_TITLE}>
              Payment method
            </h2>
            <RadioCards
              name="payment"
              legend="Payment method"
              options={paymentMethods}
              value={paymentId}
              onChange={setPaymentId}
            />
            <p className="mt-5 max-w-[52ch] leading-relaxed">
              Payments are not connected yet, so we will not ask for card or
              account details.
            </p>
          </section>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-[calc(var(--header)+2rem)]">
            <OrderSummary
              subtotal={subtotal}
              shipping={shipping.price}
              shippingLabel={shipping.label}
              before={
                <OrderLines
                  lines={items.map(({ product, quantity, total }) => ({
                    slug: product.slug,
                    quantity,
                    total,
                  }))}
                />
              }
            >
              <Button
                type="submit"
                disabled={status === "placing"}
                className="mt-7 w-full"
              >
                {status === "placing" ? "Placing order…" : "Place demo order"}
              </Button>
              <p role="alert" className="mt-3 text-clay empty:hidden">
                {errorCount > 0 &&
                  `${plural(errorCount, "field")} above ${errorCount === 1 ? "needs" : "need"} your attention.`}
                {status === "failed" &&
                  "The order did not go through. Your bag is safe, so please try again."}
              </p>
              <div className="mt-3 text-center">
                <TextLink href="/cart">Edit bag</TextLink>
              </div>
            </OrderSummary>
          </div>
        </div>
      </form>
    </>
  );
}
