'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { localize } from '@/lib/i18n';
import { useLocale, usePageTransition } from '@/components/animations/PageTransition';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Internal paths are written without the language ('/contact'); the current language is added. */
  href: string;
  children: ReactNode;
  /** Set when the href already contains its language prefix (language switcher). */
  raw?: boolean;
};

const isInternal = (href: string) => href.startsWith('/');

/** Site link: adds the language prefix and plays the page transition for internal routes. */
export function Link({ href, raw, onClick, children, ...rest }: Props) {
  const locale = useLocale();
  const { navigate } = usePageTransition();
  const pathname = usePathname();

  if (!isInternal(href)) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const target = raw ? href : localize(href, locale);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const [path] = target.split(/[?#]/);
    // Same page (maybe a different #section): let the browser / Lenis handle it.
    if (path === pathname) return;
    e.preventDefault();
    navigate(target);
  };

  return (
    <NextLink href={target} onClick={handleClick} {...rest}>
      {children}
    </NextLink>
  );
}
