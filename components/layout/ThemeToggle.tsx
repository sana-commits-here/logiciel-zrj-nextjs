'use client';

import type { CommonContent } from '@/content/types';
import { Icon } from '@/components/ui/Icon';

/** Light / dark switch. The choice is saved; until then the system setting is followed. */
export function ThemeToggle({ t }: { t: CommonContent }) {
  const toggle = () => {
    const html = document.documentElement;
    const dark = !html.classList.contains('dark');
    html.classList.toggle('dark', dark);
    try {
      localStorage.setItem('zrj-theme', dark ? 'dark' : 'light');
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1a1815' : '#f7f4ec');
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-sm border border-line transition-colors hover:border-line-strong"
    >
      <span className="sr-only theme-dark:hidden">{t.themeToDark}</span>
      <span className="sr-only hidden theme-dark:inline">{t.themeToLight}</span>
      <Icon name="moon" size={18} className="transition-transform duration-500 ease-out-expo theme-dark:-translate-y-8" />
      <Icon name="sun" size={18} className="absolute translate-y-8 text-lime transition-transform duration-500 ease-out-expo theme-dark:translate-y-0" />
    </button>
  );
}
