import { SAMPLE_PRICES } from "@/data/store";

export default function SamplePriceNote({ className = "" }) {
  if (!SAMPLE_PRICES) return null;
  return (
    <p className={className}>Sample prices, shown for demonstration only.</p>
  );
}
