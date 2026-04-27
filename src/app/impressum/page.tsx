import type { Metadata } from 'next';
import CompactBar from '@/components/layout/CompactBar';
import { siteData } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Impressum',
  description:
    'Impressum der Dachdeckerei Brandlmeier GmbH, Kirchfeldstraße 14, 85235 Odelzhausen.',
  robots: { index: true, follow: true },
};

export default function ImpressumPage() {
  return (
    <>
      <CompactBar eyebrow="Rechtliches" title="Impressum" />
      <section className="section-y">
        <div className="container-x">
          <article className="max-w-3xl whitespace-pre-line text-base leading-[1.6] text-[color:var(--color-neutral-700)]">
            {siteData.legalContent.impressum}
          </article>
        </div>
      </section>
    </>
  );
}
