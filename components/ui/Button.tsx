import Link from 'next/link';
import { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'ghost' | 'text';
type Size = 'md' | 'lg';
type Arrow = 'right' | 'left' | 'none';

const base =
  'group relative inline-flex items-center justify-center gap-2 font-utility uppercase tracking-widest2 text-xs font-medium transition-all duration-300 ease-blade focus-visible:outline-offset-4 disabled:opacity-40 disabled:pointer-events-none min-h-[44px]';

const variants: Record<Variant, string> = {
  primary:
    'border border-accent/60 text-ink bg-accent/[0.08] hover:bg-accent/[0.16] hover:border-accent-bright active:bg-accent/[0.22] px-7 py-3.5',
  ghost:
    'border border-ink-tagline/35 text-ink-tagline hover:text-ink hover:border-accent-bright hover:bg-accent/[0.05] active:bg-accent/[0.1] px-7 py-3.5',
  text: 'min-h-[44px] text-accent-bright hover:text-ink px-1 py-3 tracking-widest2 gap-2.5',
};

const sizes: Record<Size, string> = {
  md: 'text-xs',
  lg: 'text-[13px] px-9 py-4',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Direction of the trailing/leading navigation arrow. Defaults to 'right' for
   *  links (most buttons move the user forward) and 'none' for plain buttons
   *  (form submits, etc. aren't "navigation" and shouldn't imply it). */
  arrow?: Arrow;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const isLink = 'href' in props && !!props.href;
  const {
    variant = 'primary',
    size = 'md',
    arrow = isLink ? 'right' : 'none',
    className,
    children,
    ...rest
  } = props;
  const classes = cn(base, variants[variant], size === 'lg' && sizes.lg, className);

  const corner =
    variant !== 'text' ? (
      <span
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-accent-bright/0 transition-colors duration-300 group-hover:border-accent-bright/70"
      />
    ) : null;

  const arrowIcon =
    arrow === 'right' ? (
      <ArrowRight
        aria-hidden
        size={14}
        strokeWidth={2}
        className="shrink-0 transition-transform duration-300 ease-blade group-hover:translate-x-1"
      />
    ) : arrow === 'left' ? (
      <ArrowLeft
        aria-hidden
        size={14}
        strokeWidth={2}
        className="shrink-0 transition-transform duration-300 ease-blade group-hover:-translate-x-1"
      />
    ) : null;

  const content =
    arrow === 'left' ? (
      <>
        {arrowIcon}
        {children}
      </>
    ) : (
      <>
        {children}
        {arrowIcon}
      </>
    );

  if (isLink) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {content}
        {corner}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
      {corner}
    </button>
  );
}
