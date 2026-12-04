import Image from 'next/image';
import type { CommonContent, Locale } from '@/content/types';
import { COMPANY, LOGO, PHOTO_CREDIT } from '@/content/site';
import { LOCALES, LOCALE_INFO, localize, type PageKey } from '@/lib/i18n';
import { Link } from '@/components/ui/Link';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { navItems } from './nav';
import { FooterYear } from './FooterYear';

/**
 * Footer: optional "Let's talk" band, brand + contact, links, head office, global presence,
 * an oversized wordmark, then copyright, photo credit, languages and back-to-top.
 */
export function Footer({ t, locale, page, cta, credit }: { t: CommonContent; locale: Locale; page: PageKey; cta?: boolean; credit?: boolean }) {
  const presence = [
    { region: t.north_america, cities: [[t.montr_al, t.canada_head_office], [t.gatineau, t.canada], [t.rhode_island, t.united_states], [t.orlando, t.united_states]] },
    { region: t.europe, cities: [[t.marseille, t.france, COMPANY.regional[0].phone]] },
    { region: t.africa, cities: [[t.tangier, t.morocco, COMPANY.regional[1].phone]] },
    { region: t.asia, cities: [[t.hyderabad, t.india]] },
  ] as const;

  return (
    <footer className="dark relative overflow-hidden bg-ink-deep text-fg">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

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

      <div className="container-wide relative grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <Link href="/" className="flex items-center gap-3">
            <Image src={LOGO.mark.src} alt="" width={44} height={44} />
            <span className="flex flex-col leading-none" dir="ltr">
              <span className="font-display text-lg font-bold">{COMPANY.name}</span>
              <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-gray-400" dir="auto">{t.intelligence_automation}</span>
            </span>
            <span className="sr-only"> — {t.home}</span>
          </Link>
          <p className="mt-6 max-w-sm text-gray-400">{t.footer_tagline}</p>
          <div className="mt-8 flex flex-col gap-3">
            {[
              { href: COMPANY.phone.href, icon: 'phone' as const, label: t.call_us, value: COMPANY.phone.display },
              { href: `mailto:${COMPANY.email}`, icon: 'mail' as const, label: t.email_us, value: COMPANY.email },
            ].map((c) => (
              <a key={c.href} href={c.href} className="glow-card group flex items-center gap-4 rounded-sm border border-white/10 p-4 transition-colors hover:border-lime/60" data-tilt="3">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-lime/10 text-lime">
                  <Icon name={c.icon} size={18} />
                </span>
                <span className="flex flex-col">
                  <small className="font-mono text-[0.68rem] uppercase tracking-wider text-gray-400">{c.label}</small>
                  <bdi className="font-semibold">{c.value}</bdi>
                </span>
              </a>
            ))}
          </div>
        </div>

        <nav aria-label={t.company} className="lg:col-span-2" data-reveal>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-gray-400">{t.company}</h3>
          <ul className="flex flex-col gap-3">
            {navItems(t).map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="link-draw text-gray-200 hover:text-white">{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2" data-reveal>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-gray-400">{t.head_office}</h3>
          <address className="flex items-start gap-2 not-italic text-gray-200">
            <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-lime" />
            {t.montr_al_canada}
          </address>
          <Link href="/contact?reason=demo#contact-form" className="group mt-6 inline-flex items-center gap-2 font-semibold text-lime">
            {t.request_a_demo}
            <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
          </Link>
        </div>

        <div className="md:col-span-2 lg:col-span-4" data-reveal>
          <h3 className="mb-5 flex flex-wrap items-baseline gap-3 font-mono text-xs uppercase tracking-[0.16em] text-gray-400">
            {t.global_presence}
            <span className="rounded-full border border-lime/40 px-2 py-0.5 text-[0.65rem] text-lime">{t.presence_count}</span>
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6">
            {presence.map((g) => (
              <div key={g.region}>
                <h4 className="mb-2 text-sm font-semibold text-white">{g.region}</h4>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {g.cities.map(([city, country, phone]) => (
                    <li key={city} className="flex flex-col">
                      <span className="text-gray-200">{city}</span>
                      <span className="text-xs text-gray-400">{country}</span>
                      {phone && (
                        <a href={phone.href} className="text-xs text-lime hover:underline">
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

      <div className="container-wide relative select-none overflow-hidden" aria-hidden="true">
        <p
          className="whitespace-nowrap text-center font-display text-[clamp(3.5rem,16vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.14)]"
          dir="ltr"
          data-reveal="up"
        >
          {COMPANY.shortName}
        </p>
      </div>

      <div className="container-wide relative flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-gray-400 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <span>
            &copy; <FooterYear /> {t.copyright}
          </span>
          {credit !== false && (
            <small className="text-xs">
              {t.credit_autoxia_photo}{' '}
              <a href={PHOTO_CREDIT.source} target="_blank" rel="noopener" className="underline hover:text-white">{PHOTO_CREDIT.author}</a>
              {t.arrow_2}{' '}
              <a href={PHOTO_CREDIT.licenseUrl} target="_blank" rel="noopener license" className="underline hover:text-white">{PHOTO_CREDIT.license}</a>
              {t.credit_cropped}
            </small>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label={t.nav_language_label} className="flex flex-wrap items-center gap-3">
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
          <a href="#main" className="group inline-flex items-center gap-2 text-white">
            {t.back_to_top}
            <Icon name="arrowUp" size={16} className="transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
