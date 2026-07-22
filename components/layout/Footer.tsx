import Link from 'next/link';
import { Linkedin, Mail } from 'lucide-react';
import { VaelithMark } from './VaelithMark';

const NAV_LINKS = [
  { href: '/approach', label: 'Approach' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-void">
      <div className="mx-auto max-w-content px-6 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-3">
              <VaelithMark size={14} variant="flat" />
              <span className="font-display text-sm tracking-widest2 text-ink">VAELITH</span>
            </Link>
            <p className="mt-4 font-body text-sm italic text-ink-tagline">
              Engineering Clarity from Complexity.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:flex sm:flex-wrap sm:gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-utility text-[11px] uppercase tracking-widest2 text-ink-tagline transition-colors hover:text-accent-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/company/vaelith/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vaelith on LinkedIn"
              className="flex h-11 w-11 items-center justify-center border border-hairline text-ink-tagline transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              <Linkedin size={16} strokeWidth={1.5} />
            </a>
            <a
              href="mailto:vaelith.co@gmail.com"
              aria-label="Email Vaelith"
              className="flex h-11 w-11 items-center justify-center border border-hairline text-ink-tagline transition-colors hover:border-accent-bright hover:text-accent-bright"
            >
              <Mail size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-utility text-[11px] tracking-wide text-ink-faint">
            © {year} Vaelith. All rights reserved.
          </p>
          <p className="font-utility text-[11px] uppercase tracking-widest2 text-ink-faint">
            Systems over silos.
          </p>
        </div>
      </div>
    </footer>
  );
}
