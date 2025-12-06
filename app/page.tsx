import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { ServicePreview } from "@/components/home/ServicePreview";
import { PainPoints } from "@/components/home/PainPoints";
import { Reviews } from "@/components/home/Reviews";
import { CtaSection } from "@/components/home/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <PainPoints />
      <ServicePreview />
      <Reviews />
      <CtaSection />
    </>
  );
}
