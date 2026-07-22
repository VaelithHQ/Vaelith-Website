import { Button } from '@/components/ui/Button';
import { VaelithMark } from '@/components/layout/VaelithMark';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center sm:px-8">
      <VaelithMark size={27} variant="flat" className="mb-8 opacity-70" />
      <p className="font-utility text-xs uppercase tracking-widest3 text-accent-bright">404</p>
      <h1 className="mt-5 font-display text-3xl font-medium tracking-wide text-ink">
        This page doesn't exist.
      </h1>
      <p className="mt-4 font-body text-lg text-ink-tagline">
        Which, if you think about it, is a data integrity problem. We'd fix it.
      </p>
      <div className="mt-9">
        <Button href="/" variant="ghost" arrow="left">
          Back Home
        </Button>
      </div>
    </div>
  );
}
