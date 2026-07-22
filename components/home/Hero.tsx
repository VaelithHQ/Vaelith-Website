import { Button } from '@/components/ui/Button';
import { VaelithMark } from '@/components/layout/VaelithMark';

const RING_COUNT = 5;

function RippleRings() {
  return (
    <svg viewBox="0 0 380 130" className="w-[230px] sm:w-[260px]" aria-hidden>
      {Array.from({ length: RING_COUNT }).map((_, i) => (
        <ellipse
          key={i}
          className="ripple-ring"
          cx="190"
          cy="65"
          rx={26 + i * 17}
          ry={7 + i * 4.2}
          fill="none"
          stroke="#d7dee6"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-16 text-center sm:px-8">
      {/* The centerpiece: the mark floating just above rippling "water" —
          normal flex stacking, not absolute math, so the gap is exactly
          what the margin says it is. */}
      <div className="relative mb-2 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden
            className="pointer-events-none absolute h-[100px] w-[100px] rounded-full bg-accent/[0.24] blur-[46px]"
          />
          <div className="float-mark relative z-10">
            <VaelithMark
              size={44}
              variant="metallic"
              priority
              className="drop-shadow-[0_0_22px_rgba(154,164,178,0.3)]"
            />
          </div>
        </div>
        <div className="-mt-1">
          <RippleRings />
        </div>
      </div>

      <p
        className="relative mt-4 animate-fade-up font-utility text-xs uppercase tracking-widest3 text-accent-bright opacity-0 sm:text-sm"
        style={{ animationDelay: '120ms' }}
      >
        Systemic Engineering
      </p>

      <h1
        className="relative mt-6 max-w-4xl animate-fade-up font-display text-[32px] font-medium leading-[1.18] tracking-wide text-ink opacity-0 xs:text-4xl sm:text-5xl md:text-6xl"
        style={{ animationDelay: '220ms' }}
      >
        Engineering Clarity
        <br />
        from Complexity.
      </h1>

      <p
        className="relative mt-7 max-w-lg animate-fade-up font-body text-lg italic text-ink-tagline opacity-0 sm:text-xl"
        style={{ animationDelay: '360ms' }}
      >
        We read the whole system before we touch any part of it.
      </p>

      <div
        className="relative mt-11 flex animate-fade-up flex-col gap-4 opacity-0 sm:flex-row"
        style={{ animationDelay: '480ms' }}
      >
        <Button href="/approach" variant="primary" size="lg">
          See Our Approach
        </Button>
        <Button href="/contact" variant="ghost" size="lg">
          Get in Touch
        </Button>
      </div>

      <svg
        className="relative mt-16 animate-fade-up opacity-0"
        style={{ animationDelay: '620ms' }}
        width="14"
        height="18"
        viewBox="0 0 14 18"
        fill="none"
        aria-hidden
      >
        <path
          className="draw-path"
          d="M1 1L7 17L13 1"
          stroke="#9aa4b2"
          strokeWidth="1"
          strokeLinecap="square"
          pathLength={1}
        />
      </svg>
    </section>
  );
}
