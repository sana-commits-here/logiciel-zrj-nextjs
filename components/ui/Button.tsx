import type { ReactNode } from 'react';
import { Link } from './Link';
import { Icon } from './Icon';
import { cn } from './cn';

type Variant = 'primary' | 'outline' | 'light' | 'ghost';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-lime text-ink-deep border-lime hover:bg-lime-300 hover:border-lime-300',
  outline: 'border-line-strong text-fg hover:bg-fg hover:text-bg',
  light: 'border-white/40 text-white hover:border-white hover:bg-white hover:text-ink-deep',
  ghost: 'border-transparent text-fg hover:border-line',
};

interface Props {
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

/** Button or link styled as a button. Magnetic by default; the arrow nudges forward on hover. */
export function Button({ href, variant = 'primary', arrow, magnetic = true, className, children, ...rest }: Props) {
  const classes = cn(
    'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-sm border px-6 py-3 text-[0.95rem] font-semibold tracking-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    className,
  );
  const inner = (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <Icon name="arrow" size={18} className="relative transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      )}
    </>
  );
  const mag = magnetic ? { 'data-magnetic': '' } : {};
  if (href) {
    return (
      <Link href={href} className={classes} {...mag}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={classes} type={rest.type ?? 'button'} onClick={rest.onClick} disabled={rest.disabled} {...mag}>
      {inner}
    </button>
  );
}

/** Text link with an arrow, e.g. "Learn more →". */
export function ArrowLink({ href, children, srSuffix, className }: { href: string; children: ReactNode; srSuffix?: string; className?: string }) {
  return (
    <Link href={href} className={cn('group inline-flex items-center gap-2 font-semibold text-fg', className)}>
      <span className="link-draw">{children}</span>
      <Icon name="arrow" size={16} className="text-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      {srSuffix && <span className="sr-only">{srSuffix}</span>}
    </Link>
  );
}
