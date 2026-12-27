import CheckoutForm from "@/components/checkout/CheckoutForm";

export const metadata = {
  title: "Checkout", robots: { index: false },
  description:
    "Enter your delivery details, choose a delivery method and review your order.",
};

export default function CheckoutPage() {
  return (
    <div className="px-(--gutter) pt-(--header) pb-28 wide:pb-40">
      <CheckoutForm />
    </div>
  );
}
