import Link from 'next/link';
import { siteData } from '@/data/site-data';

export default function Footer() {
  const { site } = siteData;
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-[color:var(--color-neutral-900)] text-[color:var(--color-neutral-50)]"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          {/* Brand block — 5/12 */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-[color:var(--color-neutral-50)]">
              Dachdeckerei Brandlmeier GmbH
            </p>
            <p className="mt-2 text-sm text-[color:var(--color-neutral-300)]">
              Familienbetrieb aus Odelzhausen — seit 1987
            </p>
            <address className="mt-6 not-italic text-sm leading-relaxed text-[color:var(--color-neutral-200)]">
              {site.address.street}
              <br />
              {site.address.plz} {site.address.city}
            </address>
            <div className="mt-4 flex flex-col gap-1.5 text-sm">
              <a
                href={`tel:${site.phoneTel}`}
                className="text-[color:var(--color-neutral-50)] hover:text-accent transition-colors"
                style={{ transitionDuration: 'var(--transition-base)' }}
              >
                Telefon: {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="text-[color:var(--color-neutral-50)] hover:text-accent transition-colors"
                style={{ transitionDuration: 'var(--transition-base)' }}
              >
                {site.email}
              </a>
            </div>
          </div>

          {/* Quick links — 3/12 */}
          <nav className="md:col-span-3" aria-label="Footer-Navigation">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--color-neutral-400)]">
              Schnellzugriff
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/leistungen"
                  className="text-[color:var(--color-neutral-100)] hover:text-accent transition-colors"
                >
                  Leistungen
                </Link>
              </li>
              <li>
                <Link
                  href="/ueber-uns"
                  className="text-[color:var(--color-neutral-100)] hover:text-accent transition-colors"
                >
                  Über uns
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="text-[color:var(--color-neutral-100)] hover:text-accent transition-colors"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <a
                  href={`tel:${site.emergencyPhoneTel}`}
                  className="text-accent hover:text-[color:var(--color-accent-hover)] transition-colors font-medium"
                >
                  Notdienst: {site.emergencyPhone}
                </a>
              </li>
            </ul>
          </nav>

          {/* Trust signals — 4/12 */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--color-neutral-400)]">
              Qualität &amp; Vertrauen
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[color:var(--color-neutral-100)]">
              <li>Meisterbetrieb</li>
              <li>{site.innungMembership}</li>
              <li>Velux-Fachpartner</li>
              <li>
                {site.googleReviewScore.toString().replace('.', ',')} ★ bei{' '}
                {site.googleReviewCount} Bewertungen
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[color:var(--color-neutral-800)]">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-[color:var(--color-neutral-300)] md:flex-row md:items-center md:justify-between">
          <p>© {year} Dachdeckerei Brandlmeier GmbH</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/impressum" className="hover:text-accent transition-colors">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="hover:text-accent transition-colors">
                Datenschutz
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-accent transition-colors"
                aria-label="Cookie-Einstellungen öffnen"
              >
                Cookie-Einstellungen
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
