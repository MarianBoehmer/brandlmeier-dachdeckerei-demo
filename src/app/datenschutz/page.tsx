import type { Metadata } from 'next';
import CompactBar from '@/components/layout/CompactBar';
import { siteData } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Datenschutz',
  description:
    'Datenschutzerklärung der Dachdeckerei Brandlmeier GmbH gemäß DSGVO.',
  robots: { index: true, follow: true },
};

export default function DatenschutzPage() {
  return (
    <>
      <CompactBar eyebrow="Rechtliches" title="Datenschutz" />
      <section className="section-y">
        <div className="container-x">
          <article className="max-w-3xl whitespace-pre-line text-base leading-[1.6] text-[color:var(--color-neutral-700)]">
            {siteData.legalContent.datenschutz}
          </article>
        </div>
      </section>
    </>
  );
}
