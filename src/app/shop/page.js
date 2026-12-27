import { Suspense } from "react";
import ShopBrowser, { ShopFromUrl } from "@/components/products/ShopBrowser";
import PageTitle from "@/components/ui/PageTitle";
import SamplePriceNote from "@/components/ui/SamplePriceNote";

export const metadata = {
  title: "Shop",
  description: "All six Aurelle products, from cleanser to overnight cream.",
};

export default function ShopPage() {
  return (
    <div className="px-(--gutter) pt-(--header) pb-28 wide:pb-40">
      <PageTitle title="Shop">
        <p>
          Everything we make fits on one page. Start with what your skin is
          asking for, and add the rest when you need it.
        </p>
      </PageTitle>
      {/* The full range is prerendered, then narrowed to match the address. */}
      <Suspense fallback={<ShopBrowser />}>
        <ShopFromUrl />
      </Suspense>
      <SamplePriceNote className="mt-16" />
    </div>
  );
}
