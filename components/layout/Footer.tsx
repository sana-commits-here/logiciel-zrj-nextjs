import Image from 'next/image';
import type { CommonContent, Locale } from '@/content/types';
import { COMPANY, LOGO } from '@/content/site';
import { LOCALES, LOCALE_INFO, localize, type PageKey } from '@/lib/i18n';
import { Link } from '@/components/ui/Link';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { navItems } from './nav';
import { FooterYear } from './FooterYear';
import { FooterMap } from './FooterMap';

/**
 * Footer, a dark rounded sheet: optional "Let's talk" band; the brand with the email address as a
 * large link and contact cards; a global-presence panel (bold dotted world map with the offices,
 * continents in bold with their cities); page links, languages and back-to-top; then a large
 * fading wordmark and the copyright line.
 */
export function Footer({ t, locale, page, cta }: { t: CommonContent; locale: Locale; page: PageKey; cta?: boolean }) {
  const presence = [
    { region: t.north_america, cities: [[t.montr_al, t.canada_head_office], [t.gatineau, t.canada], [t.rhode_island, t.united_states], [t.orlando, t.united_states]] },
    { region: t.europe, cities: [[t.marseille, t.france, COMPANY.regional[0].phone]] },
    { region: t.africa, cities: [[t.tangier, t.morocco, COMPANY.regional[1].phone]] },
    { region: t.asia, cities: [[t.hyderabad, t.india]] },
  ] as const;
  const label = 'font-mono text-[0.68rem] uppercase tracking-[0.16em] text-gray-400';

  return (
    <footer className="dark relative isolate z-10 overflow-hidden rounded-t-[2rem] bg-ink-deep text-fg md:rounded-t-[3rem]">
      {/* Soft lime glow at the top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(162_197_72/0.14),transparent)]" aria-hidden="true" />

      {cta && (
        <div className="container-wide relative flex flex-col gap-8 border-b border-white/10 py-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5" data-reveal="fade">{t.cta_eyebrow}</p>
            <h2 className="display-md" data-split="">{t.cta_title}</h2>
          </div>
          <div className="flex flex-wrap gap-3" data-reveal>
            <Button href="/contact?reason=demo#contact-form" arrow>{t.request_a_demo}</Button>
            <Button href="/contact" variant="light">{t.contact_us}</Button>
          </div>
        </div>
      )}

      {/* Brand, big email link, contact cards */}
      <div className="container-wide relative grid gap-12 pb-14 pt-20 md:pt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7" data-reveal>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src={LOGO.mark.src} alt="" width={48} height={48} />
            <span className="flex flex-col leading-none" dir="ltr">
              <span className="font-display text-xl font-light">{COMPANY.name}</span>
              <span className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-gray-400" dir="auto">{t.intelligence_automation}</span>
            </span>
            <span className="sr-only"> — {t.home}</span>
          </Link>
          <p className="mt-8 max-w-md text-lg text-gray-300">{t.footer_tagline}</p>
          <p className={`${label} mt-10`}>{t.email_us}</p>
          <a
            href={`mailto:${COMPANY.email}`}
            className="group mt-3 inline-flex max-w-full items-center gap-4 font-display text-[clamp(1.6rem,4.2vw,3.6rem)] font-extralight leading-none tracking-[-0.03em] text-white"
          >
            <span className="truncate bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-2 transition-[background-size] duration-700 ease-out-expo group-hover:bg-[length:100%_1px] rtl:bg-right-bottom">
              {COMPANY.email}
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-ink-deep transition-transform duration-500 ease-out-expo group-hover:rotate-0 md:h-14 md:w-14 [&>svg]:-rotate-45 [&>svg]:transition-transform [&>svg]:duration-500 group-hover:[&>svg]:rotate-0 rtl:[&>svg]:rotate-[225deg] rtl:group-hover:[&>svg]:rotate-180">
              <Icon name="arrow" size={20} />
            </span>
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1" data-reveal>
          <a href={COMPANY.phone.href} className="group flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-5 transition-colors duration-500 hover:border-lime/50 hover:bg-white/[0.06]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
              <Icon name="phone" size={18} />
            </span>
            <span className="flex flex-col">
              <small className={label}>{t.call_us}</small>
              <bdi className="mt-1 text-lg text-white">{COMPANY.phone.display}</bdi>
            </span>
          </a>
          <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
              <Icon name="pin" size={18} />
            </span>
            <span className="flex flex-col">
              <small className={label}>{t.head_office}</small>
              <address className="mt-1 text-lg not-italic text-white">{t.montr_al_canada}</address>
            </span>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <Button href="/contact?reason=demo#contact-form" arrow className="w-full justify-between !bg-white !text-ink-deep">{t.request_a_demo}</Button>
          </div>
        </div>
      </div>

      {/* Global presence: map + continents */}
      <div className="container-wide relative" data-reveal>
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-light text-white md:text-3xl">{t.global_presence}</h3>
            <span className="rounded-full border border-lime/40 bg-lime/10 px-3 py-1 text-xs text-lime">{t.presence_count}</span>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <FooterMap />
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              {presence.map((g) => (
                <div key={g.region}>
                  <h4 className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white md:text-xl">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                    {g.region}
                  </h4>
                  <ul className="mt-3 flex flex-col gap-2.5 border-s border-white/10 ps-4 text-sm">
                    {g.cities.map(([city, country, phone]) => (
                      <li key={city} className="flex flex-col">
                        <span className="text-gray-100">{city}</span>
                        <span className="text-xs text-gray-400">{country}</span>
                        {phone && (
                          <a href={phone.href} className="mt-0.5 text-xs text-lime hover:underline">
                            <bdi>{phone.display}</bdi>
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Page links, languages, back to top */}
      <div className="container-wide relative mt-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label={t.company}>
          <ul className="flex flex-wrap gap-2">
            {navItems(t).map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-gray-200 transition-colors duration-500 hover:border-white hover:bg-white hover:text-ink-deep">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-sm">
          <nav aria-label={t.nav_language_label} className="flex flex-wrap items-center gap-3 text-gray-400">
            <Icon name="globe" size={16} />
            {LOCALES.map((l) => (
              <a
                key={l}
                href={localize(page ? `/${page}` : '/', l)}
                hrefLang={LOCALE_INFO[l].htmlLang}
                lang={LOCALE_INFO[l].htmlLang}
                aria-current={l === locale ? 'true' : undefined}
                className="hover:text-white aria-[current]:text-lime"
              >
                {LOCALE_INFO[l].name}
              </a>
            ))}
          </nav>
          <a href="#main" className="group inline-flex items-center gap-3 text-white">
            {t.back_to_top}
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink-deep">
              <Icon name="arrowUp" size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Large fading wordmark */}
      <div className="container-wide relative -mb-[0.12em] mt-10 select-none overflow-hidden" aria-hidden="true">
        <p
          className="whitespace-nowrap bg-gradient-to-b from-white/[0.16] to-white/0 bg-clip-text pb-[0.24em] text-center font-display text-[clamp(3.5rem,17vw,16rem)] font-light leading-[1] tracking-[-0.06em] text-transparent"
          dir="ltr"
        >
          {COMPANY.shortName}
        </p>
      </div>

      <div className="container-wide relative flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-gray-400 md:flex-row md:items-center md:justify-between">
        <span>
          &copy; <FooterYear /> {t.copyright}
        </span>
        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em]" dir="auto">{t.intelligence_automation}</span>
      </div>
    </footer>
  );
}
