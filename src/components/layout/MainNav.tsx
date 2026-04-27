'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { siteData } from '@/data/site-data';

const NAV_LINKS = [
  { label: 'Startseite', href: '/' },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Über uns', href: '/ueber-uns' },
  { label: 'Kontakt', href: '/kontakt' },
];

export default function MainNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter]',
        scrolled
          ? 'bg-[color:var(--color-neutral-50)] shadow-sm'
          : 'bg-transparent',
      ].join(' ')}
      style={{ transitionDuration: 'var(--transition-base)' }}
    >
      <div className="container-x flex items-center justify-between gap-6 py-4 md:py-5">
        {/* Brand block */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-accent">
            Familienbetrieb seit 1987
          </span>
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-primary">
            Dachdeckerei Brandlmeier
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm font-medium text-primary hover:text-accent transition-colors"
                  style={{ transitionDuration: 'var(--transition-base)' }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${siteData.site.phoneTel}`}
            className="flex items-center gap-2 font-display text-base font-bold text-primary hover:text-accent transition-colors"
            style={{ transitionDuration: 'var(--transition-base)' }}
          >
            <PhoneIcon className="h-4 w-4" />
            {siteData.site.phone}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Menü öffnen"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="md:hidden flex h-12 w-12 items-center justify-center text-primary"
        >
          <BurgerIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-50 md:hidden bg-[color:var(--color-neutral-50)]"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <span className="font-display text-lg font-bold text-primary">
                Dachdeckerei Brandlmeier
              </span>
              <button
                type="button"
                aria-label="Menü schließen"
                onClick={() => setOpen(false)}
                className="flex h-12 w-12 items-center justify-center text-primary"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>
            <nav className="px-6 pt-6">
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block font-display text-3xl font-bold text-primary hover:text-accent transition-colors py-3 min-h-[48px]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-10 border-t border-neutral-200 pt-6">
                <a
                  href={`tel:${siteData.site.phoneTel}`}
                  className="flex items-center gap-3 font-display text-2xl font-bold text-accent"
                >
                  <PhoneIcon className="h-5 w-5" />
                  {siteData.site.phone}
                </a>
                <p className="mt-2 text-sm text-neutral-600">
                  Notdienst rund um die Uhr bei Sturmschäden
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------- Custom inline SVG icons (NO lucide) ---------- */
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function BurgerIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
