import { capabilities } from '@/lib/data/capabilities';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { RevealOnScroll } from '@/components/layout/RevealOnScroll';

export function CapabilityPreview() {
  return (
    <section className="border-t border-hairline bg-void/40">
      <div className="mx-auto max-w-content px-6 py-24 sm:px-8 sm:py-28">
        <RevealOnScroll className="mx-auto max-w-xl text-center">
          <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">
            What We Do
          </p>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-wide text-ink sm:text-4xl">
            Three ways in. One way of thinking.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, i) => (
            <RevealOnScroll key={capability.id} delayMs={i * 100}>
              <Card className="h-full p-8">
                <h3 className="font-display text-lg font-medium tracking-wide text-ink">
                  {capability.title}
                </h3>
                <p className="mt-4 font-body text-[15px] leading-relaxed text-ink-tagline">
                  {capability.description}
                </p>
              </Card>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Button href="/what-we-do" variant="ghost">
            See What We Do
          </Button>
        </div>
      </div>
    </section>
  );
}
