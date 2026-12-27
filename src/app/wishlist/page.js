import WishlistView from "@/components/wishlist/WishlistView";

export const metadata = {
  title: "Wishlist",
  description:
    "The Aurelle products you have saved for later.",
};

export default function WishlistPage() {
  return (
    <div className="px-(--gutter) pt-(--header) pb-28 wide:pb-40">
      <WishlistView />
    </div>
  );
}
