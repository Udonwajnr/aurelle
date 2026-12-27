import CartView from "@/components/cart/CartView";

export const metadata = {
  title: "Your bag",
  description:
    "Review the products in your bag, change quantities and see your total.",
};

export default function CartPage() {
  return (
    <div className="px-(--gutter) pt-(--header) pb-28 wide:pb-40">
      <CartView />
    </div>
  );
}
