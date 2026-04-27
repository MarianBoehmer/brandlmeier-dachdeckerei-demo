'use client';

import { motion } from 'framer-motion';
import type { TestimonialsProps } from './_interfaces';

/**
 * VoicesTestimonials — featured quote + asymmetric secondary cards.
 * Distinctive: a single oversized featured quote with a 12rem decorative
 * serif glyph anchors a deliberately uneven 12-col grid where the four
 * remaining cards alternate column spans (5/5/7/5) instead of forming a
 * regular row — the asymmetry reads editorial, never AI-generated.
 */

function StarIcon({ filled = true, half = false }: { filled?: boolean; half?: boolean }) {
  if (half) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="halfStar">
            <stop offset="50%" stopColor="#E8A23B" />
            <stop offset="50%" stopColor="#D4C7B5" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path
          d="M12 2l2.99 6.06 6.69.97-4.84 4.72 1.14 6.65L12 17.27 6.02 20.4l1.14-6.65L2.32 9.03l6.69-.97L12 2z"
          fill="url(#halfStar)"
        />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2l2.99 6.06 6.69.97-4.84 4.72 1.14 6.65L12 17.27 6.02 20.4l1.14-6.65L2.32 9.03l6.69-.97L12 2z"
        fill={filled ? '#E8A23B' : '#D4C7B5'}
      />
    </svg>
  );
}

export default function VoicesTestimonials({ headline, items, rating }: TestimonialsProps) {
  const featured = items[0];
  const rest = items.slice(1);

  // Deliberately uneven column spans for the 4 secondary cards.
  const restSpans = ['lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-5'];

  return (
    <section className="bg-[var(--color-neutral-50)] py-[var(--section-py-lg)] sm:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-16">
          <div>
            <p className="uppercase tracking-wide text-sm text-[var(--color-accent)] mb-3 font-medium">
              Stimmen aus dem Landkreis
            </p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-[-0.02em] text-[var(--color-neutral-900)] max-w-2xl">
              {headline}
            </h2>
          </div>

          {/* Google Rating Badge */}
          <div
            className="bg-[var(--color-neutral-50)] border-[1.5px] border-[var(--color-accent)] flex items-center gap-3"
            style={{ borderRadius: '4px', padding: '12px 20px' }}
          >
            <div className="flex items-center gap-0.5">
              <StarIcon filled />
              <StarIcon filled />
              <StarIcon filled />
              <StarIcon filled />
              <StarIcon half />
            </div>
            <span className="text-sm text-[var(--color-neutral-800)] font-medium whitespace-nowrap">
              {rating.score.toLocaleString('de-DE')} bei {rating.count} Bewertungen
            </span>
          </div>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-12 gap-6 grid-flow-dense">
          {/* Featured testimonial */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="col-span-12 lg:col-span-7 lg:row-span-2 relative bg-[var(--color-neutral-50)] border-[1.5px] border-[var(--color-neutral-200)] p-8 lg:p-12 overflow-hidden"
              style={{ borderRadius: 'var(--radius-card)' }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute"
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: 'clamp(9rem, 14vw, 12rem)',
                  color: 'var(--color-accent)',
                  opacity: 0.12,
                  lineHeight: 0.8,
                  top: '-20px',
                  left: '10px',
                  fontWeight: 700,
                }}
              >
                &ldquo;
              </span>

              <blockquote className="relative pt-16">
                <p className="font-display italic text-2xl lg:text-3xl text-[var(--color-neutral-900)] leading-snug mb-6">
                  {featured.quote}
                </p>
                <footer className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-medium text-[var(--color-neutral-900)]">
                    {featured.authorInitials}
                  </span>
                  <span className="text-[var(--color-neutral-600)] text-sm">
                    · {featured.authorCity}
                  </span>
                  <span className="text-[var(--color-accent)] text-xs uppercase tracking-wide font-medium ml-auto">
                    {featured.service}
                  </span>
                </footer>
              </blockquote>
            </motion.div>
          )}

          {/* Secondary cards */}
          {rest.map((t, i) => (
            <motion.div
              key={`${t.authorInitials}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 * (i + 1), ease: [0.4, 0, 0.2, 1] }}
              className={`col-span-12 sm:col-span-6 ${restSpans[i] ?? 'lg:col-span-5'} bg-[var(--color-neutral-100)] border-[1.5px] border-[var(--color-neutral-300)] p-6 lg:p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)] cursor-default`}
              style={{ borderRadius: 'var(--radius-card)' }}
            >
              <span
                aria-hidden="true"
                className="block text-3xl text-[var(--color-accent)] leading-none mb-2"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif', opacity: 0.5 }}
              >
                &ldquo;
              </span>
              <p className="text-base text-[var(--color-neutral-800)] leading-relaxed mb-5">
                {t.quote}
              </p>
              <footer className="text-sm">
                <span className="font-medium text-[var(--color-neutral-900)]">
                  {t.authorInitials}
                </span>
                <span className="text-[var(--color-neutral-600)]"> · {t.authorCity}</span>
              </footer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
