import type { ReactNode } from 'react';
import { Link } from './Link';
import { Icon } from './Icon';
import { cn } from './cn';

type Variant = 'primary' | 'outline' | 'light' | 'ghost';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-fg text-bg border-fg',
  outline: 'border-line text-fg bg-surface/40 hover:border-fg',
  light: 'border-white/30 text-white hover:border-white',
  ghost: 'border-transparent text-fg hover:border-line',
};
const DOT: Record<Variant, string> = {
  primary: 'bg-lime text-ink-deep',
  outline: 'bg-fg text-bg',
  light: 'bg-white text-ink-deep',
  ghost: 'bg-fg text-bg',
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

/**
 * Pill button or link. The label rolls up on hover (a second copy slides in); the arrow sits in a
 * small round badge that turns on hover. Magnetic by default.
 */
export function Button({ href, variant = 'primary', arrow, magnetic = true, className, children, ...rest }: Props) {
  const classes = cn(
    'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full border py-2 text-[0.95rem] font-medium tracking-tight transition-[border-color,background-color] duration-500 disabled:cursor-not-allowed disabled:opacity-60',
    arrow ? 'ps-6 pe-2' : 'px-6',
    VARIANTS[variant],
    className,
  );
  const inner = (
    <>
      <span className="roll relative">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {arrow && (
        <span className={cn('relative flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-700 ease-out-expo group-hover:-rotate-45 rtl:group-hover:rotate-45', DOT[variant])}>
          <Icon name="arrow" size={16} className="rtl:-scale-x-100" />
        </span>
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
    <Link href={href} className={cn('group inline-flex items-center gap-2 font-medium text-fg', className)}>
      <span className="link-draw">{children}</span>
      <Icon name="arrow" size={16} className="text-accent transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      {srSuffix && <span className="sr-only">{srSuffix}</span>}
    </Link>
  );
}
