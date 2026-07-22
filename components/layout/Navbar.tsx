'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VaelithMark } from './VaelithMark';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/approach', label: 'Approach' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500',
        scrolled || open
          ? 'border-hairline bg-base/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      )}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 font-display text-sm tracking-widest2 text-ink transition-colors hover:text-accent-bright"
        >
          <VaelithMark
            size={16}
            variant="flat"
            priority
            className="[filter:drop-shadow(0_0_0px_rgba(215,222,230,0))] transition-[filter] duration-700 ease-out group-hover:[filter:drop-shadow(0_0_16px_rgba(215,222,230,0.6))]"
          />
          <span className="hidden sm:inline">VAELITH</span>
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'font-utility text-[11px] uppercase tracking-widest2 transition-colors duration-300',
                    active ? 'text-accent-bright' : 'text-ink-tagline hover:text-ink'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden border border-accent/50 px-5 py-2.5 font-utility text-[11px] uppercase tracking-widest2 text-ink transition-colors duration-300 hover:border-accent-bright hover:text-accent-bright md:inline-block"
        >
          Contact
        </Link>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2.5 p-2.5 text-ink md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-base px-6 pb-8 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} className="border-b border-hairline/60">
                  <Link
                    href={link.href}
                    className={cn(
                      'block py-4 font-display text-lg tracking-wide transition-colors',
                      active ? 'text-accent-bright' : 'text-ink hover:text-accent-bright'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/contact"
                className="mt-6 block border border-accent/50 px-5 py-3.5 text-center font-utility text-[11px] uppercase tracking-widest2 text-ink"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
