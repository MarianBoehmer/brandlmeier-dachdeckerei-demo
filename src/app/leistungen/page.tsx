import type { Metadata } from 'next';
import CompactBar from '@/components/layout/CompactBar';
import { siteData } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Leistungen — Dachdecker im Landkreis Dachau',
  description:
    'Alle Leistungen der Dachdeckerei Brandlmeier: Dacheindeckung, Flachdach, Spenglerei, Velux-Dachfenster, Wärmedämmung, 24h-Notdienst.',
  robots: { index: true, follow: true },
};

export default function LeistungenPage() {
  return (
    <>
      <CompactBar eyebrow="Was wir machen" title="Leistungen" />
      <section className="section-y">
        <div className="container-x">
          <p className="max-w-2xl text-lg text-[color:var(--color-neutral-600)]">
            {siteData.services.subheadline}
          </p>
          <ul className="mt-12 divide-y divide-[color:var(--color-neutral-200)]">
            {siteData.services.items.map((service, i) => (
              <li key={service.title} className="grid grid-cols-12 gap-6 py-8">
                <span className="col-span-2 md:col-span-1 font-display text-2xl font-bold text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="col-span-10 md:col-span-11">
                  <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-primary">
                    {service.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-[1.6] text-[color:var(--color-neutral-600)]">
                    {service.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
