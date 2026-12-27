import { CURRENCY, LOCALE } from "@/data/store";

const money = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: CURRENCY,
});

/** Formats an amount given in pence. */
export const formatPrice = (pence) => money.format(pence / 100);

export const plural = (count, word) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

/** Returns a message, or an empty string when the address looks right. */
export function validateEmail(email) {
  if (!email) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return "Check the address. It should look like name@example.com.";
  return "";
}
