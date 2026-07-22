import { Hero } from '@/components/home/Hero';
import { PhilosophyPreview } from '@/components/home/PhilosophyPreview';
import { CapabilityPreview } from '@/components/home/CapabilityPreview';
import { ClosingCta } from '@/components/home/ClosingCta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PhilosophyPreview />
      <CapabilityPreview />
      <ClosingCta />
    </>
  );
}
