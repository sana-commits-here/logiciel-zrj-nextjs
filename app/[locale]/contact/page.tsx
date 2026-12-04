import type { Metadata } from 'next';
import { getContent } from '@/content';
import type { Locale } from '@/content/types';
import { COMPANY, IMAGES } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/PageHero';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { LocationsMap } from '@/components/sections/contact/LocationsMap';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Footer } from '@/components/layout/Footer';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, 'contact', getContent(locale).contact.meta);
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const { contact, common } = getContent(locale);
  const { office } = contact;
  const lines = [
    { icon: 'pin' as const, label: office.addressLabel, value: <address className="not-italic">{office.address}</address> },
    { icon: 'phone' as const, label: office.phoneLabel, value: <a href={COMPANY.phone.href} className="link-draw"><bdi>{COMPANY.phone.display}</bdi></a> },
    { icon: 'mail' as const, label: office.emailLabel, value: <a href={`mailto:${COMPANY.email}`} className="link-draw">{COMPANY.email}</a> },
  ];

  return (
    <>
      <main id="main">
        <PageHero content={contact.hero} image={IMAGES.officeCorridor} current={common.contact_us} breadcrumbLabel={common.breadcrumb}>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact?reason=demo#contact-form" arrow>{common.request_a_demo}</Button>
            <a
              href={COMPANY.phone.href}
              className="inline-flex min-h-12 items-center gap-3 rounded-full border border-line bg-surface/40 px-6 font-medium text-fg transition-colors duration-500 hover:border-fg hover:bg-fg hover:text-bg"
              data-magnetic=""
            >
              <Icon name="phone" size={18} />
              <bdi>{contact.hero.call}</bdi>
            </a>
          </div>
        </PageHero>

        <section aria-label={contact.sectionLabel} className="py-24 md:py-32">
          <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div className="dark relative overflow-hidden rounded-sm bg-ink-deep p-8 text-fg md:p-10" data-reveal>
              <div className="grid-backdrop absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <p className="eyebrow mb-4">{office.eyebrow}</p>
                <h2 className="font-display text-3xl font-light">{office.title}</h2>
                <ul className="mt-8 flex flex-col gap-5">
                  {lines.map((l) => (
                    <li key={l.label} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-lime/10 text-lime">
                        <Icon name={l.icon} size={20} />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-mono text-[0.68rem] uppercase tracking-wider text-gray-400">{l.label}</span>
                        <span className="text-lg font-medium text-white">{l.value}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 border-t border-white/10 pt-6">
                  <p className="font-mono text-[0.68rem] uppercase tracking-wider text-gray-400">{office.regionalLabel}</p>
                  <ul className="mt-4 flex flex-col gap-3 text-sm">
                    {COMPANY.regional.map((r, i) => (
                      <li key={r.key} className="flex flex-wrap gap-x-4 gap-y-1">
                        <span className="w-20 font-medium text-white">{office.regions[i]}</span>
                        <a href={r.phone.href} className="text-lime hover:underline"><bdi>{r.phone.display}</bdi></a>
                        {'email' in r && <a href={`mailto:${r.email}`} className="text-lime hover:underline">{r.email}</a>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div id="contact-form-card" className="scroll-mt-28 rounded-sm border border-line bg-surface p-8 md:p-10" data-reveal>
              <h2 id="form-title" className="font-display text-3xl font-light">{contact.form.title}</h2>
              <p className="mt-3 text-fg-muted">{contact.form.intro}</p>
              <div className="mt-8">
                <ContactForm content={contact.form} t={common} />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="locations-title" className="dark relative overflow-hidden bg-ink-deep py-28 text-fg md:py-36">
          <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container-x relative">
            <div className="mb-16 max-w-3xl">
              <p className="eyebrow mb-6" data-reveal="fade">{contact.locations.eyebrow}</p>
              <h2 id="locations-title" className="display-lg" data-split="">{contact.locations.title}</h2>
              <p className="lead mt-6 text-gray-300" data-reveal>{contact.locations.lead}</p>
            </div>
            <LocationsMap content={contact.locations} />
          </div>
        </section>
      </main>
      <Footer t={common} locale={locale} page="contact" cta />
    </>
  );
}
