import OrderConfirmation from "@/components/checkout/OrderConfirmation";

export const metadata = { title: "Order confirmation", robots: { index: false } };

export default function OrderConfirmationPage() {
  return (
    <div className="px-(--gutter) pt-(--header) pb-28 wide:pb-40">
      <OrderConfirmation />
    </div>
  );
}
