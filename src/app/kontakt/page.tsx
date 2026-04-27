import type { Metadata } from 'next';
import CompactBar from '@/components/layout/CompactBar';
import { siteData } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Kontakt — Dachdeckerei Brandlmeier in Odelzhausen',
  description:
    'Direkter Kontakt zur Dachdeckerei Brandlmeier. Telefon, E-Mail, Adresse und 24h-Notdienst bei Sturmschäden.',
  robots: { index: true, follow: true },
};

export default function KontaktPage() {
  const { site, contact } = siteData;
  return (
    <>
      <CompactBar eyebrow={contact.eyebrow} title="Kontakt" />
      <section className="section-y">
        <div className="container-x grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary">
              {contact.headline}
            </h2>
            <p className="mt-4 max-w-prose text-base leading-[1.6] text-[color:var(--color-neutral-600)]">
              {contact.subheadline}
            </p>

            <div className="mt-10">
              <a
                href={`tel:${site.phoneTel}`}
                className="font-display text-3xl md:text-4xl font-bold text-primary hover:text-accent transition-colors"
                style={{ transitionDuration: 'var(--transition-base)' }}
              >
                {site.phone}
              </a>
              <p className="mt-2 text-sm font-medium text-accent">
                24 Stunden bei Sturmschäden
              </p>
            </div>

            <dl className="mt-10 space-y-4 text-sm text-[color:var(--color-neutral-700)]">
              <div>
                <dt className="font-medium text-[color:var(--color-neutral-500)] uppercase tracking-[0.12em] text-xs mb-1">
                  E-Mail
                </dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="hover:text-accent transition-colors"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[color:var(--color-neutral-500)] uppercase tracking-[0.12em] text-xs mb-1">
                  Adresse
                </dt>
                <dd>
                  {site.address.street}
                  <br />
                  {site.address.plz} {site.address.city}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[color:var(--color-neutral-500)] uppercase tracking-[0.12em] text-xs mb-1">
                  Öffnungszeiten
                </dt>
                <dd className="whitespace-pre-line">{site.openingHours}</dd>
              </div>
            </dl>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <p className="text-sm text-[color:var(--color-neutral-500)]">
              Kontaktformular folgt — die DirectContact-Sektion wird parallel von einem weiteren
              Build-Schritt eingebaut.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
