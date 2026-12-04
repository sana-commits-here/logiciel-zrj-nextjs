import type { CommonContent } from '@/content/types';

/** Main navigation, in menu order. */
export const navItems = (t: CommonContent) => [
  { href: '/', label: t.home },
  { href: '/about', label: t.about_us },
  { href: '/services', label: t.services_solutions },
  { href: '/projects', label: t.projects },
  { href: '/faq', label: t.faq },
  { href: '/insights', label: t.insights },
  { href: '/contact', label: t.contact_us },
];

export type NavItem = ReturnType<typeof navItems>[number];
