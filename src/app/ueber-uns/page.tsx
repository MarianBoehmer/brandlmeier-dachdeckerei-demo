import type { Metadata } from 'next';
import CompactBar from '@/components/layout/CompactBar';
import { siteData } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Über uns — Familienbetrieb Brandlmeier seit 1987',
  description:
    'Familie Brandlmeier — Dachdeckermeister in zweiter Generation aus Odelzhausen, gegründet 1987. Eigenes Team, ohne Subunternehmer.',
  robots: { index: true, follow: true },
};

export default function UeberUnsPage() {
  return (
    <>
      <CompactBar eyebrow={siteData.about.eyebrow} title="Über uns" />
      <section className="section-y">
        <div className="container-x grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-primary">
              {siteData.about.headline}
            </h2>
            <div className="mt-8 space-y-6 text-base leading-[1.6] text-[color:var(--color-neutral-700)]">
              {siteData.about.body.split('\n\n').map((p, i) => (
                <p key={i} className="max-w-[56ch]">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <aside className="col-span-12 lg:col-span-4">
            <p className="eyebrow mb-4">Unsere Werte</p>
            <ul className="flex flex-wrap gap-3">
              {siteData.about.values.map((v) => (
                <li
                  key={v}
                  className="border-l-[1.5px] border-accent bg-[color:var(--color-neutral-100)] px-3 py-2 text-sm text-[color:var(--color-neutral-700)] rounded-base"
                >
                  {v}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
