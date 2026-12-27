// Shop settings. Prices here and in products.js are SAMPLES, in pence.
// Once they are real, set SAMPLE_PRICES to false to hide the notices.
export const SAMPLE_PRICES = true;
// The public address, used in link previews and the sitemap. Set it as
// NEXT_PUBLIC_SITE_URL where the site is hosted.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const CURRENCY = "GBP";
export const LOCALE = "en-GB";
export const MAX_QUANTITY = 10;

export const shippingMethods = [
  {
    id: "standard",
    label: "Standard delivery",
    detail: "3 to 5 working days",
    price: 400,
  },
  {
    id: "express",
    label: "Express delivery",
    detail: "1 to 2 working days",
    price: 900,
  },
];

// Choices only: nothing is charged. See lib/orders.js for where a payment
// provider would be connected.
export const paymentMethods = [
  { id: "card", label: "Credit or debit card" },
  { id: "paypal", label: "PayPal" },
  { id: "bank-transfer", label: "Bank transfer" },
];
