import Campaign from "@/components/sections/Campaign";
import Hero from "@/components/sections/Hero";
import Ingredients from "@/components/sections/Ingredients";
import Newsletter from "@/components/sections/Newsletter";
import Philosophy from "@/components/sections/Philosophy";
import Range from "@/components/sections/Range";
import Ritual from "@/components/sections/Ritual";
import Story from "@/components/sections/Story";

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Range />
      <Story />
      <Ingredients />
      <Ritual />
      <Campaign />
      <Newsletter />
    </>
  );
}
