'use client';

import { motion } from 'framer-motion';
import type { LocalSeoProps } from './_interfaces';

/**
 * LandkreisMap — dark-background local SEO with service area pills.
 * Distinctive: this is the single dark section of the page (warm anthracite
 * with a soft terrakotta blur in the corner) — a deliberate vertical-rhythm
 * break against the surrounding cremeweiß sections.
 */

export default function LandkreisMap({
  eyebrow,
  headline,
  body,
  serviceArea,
  stats,
  primaryLocation,
}: LocalSeoProps) {
  return (
    <section className="bg-[var(--color-neutral-900)] text-[var(--color-neutral-50)] py-[var(--section-py-lg)] sm:py-32 relative overflow-hidden">
      {/* Subtle warm corner glow — NOT glassmorphism, just a colored blur */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[var(--color-accent)] blur-3xl pointer-events-none"
        style={{ opacity: 0.06 }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT */}
          <div className="col-span-12 lg:col-span-6">
            <p className="uppercase tracking-wide text-sm text-[var(--color-accent)] mb-4 font-medium">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-[-0.02em] text-white mb-6">
              {headline}
            </h2>
            {/* Thin terrakotta underline accent */}
            <div
              aria-hidden="true"
              className="h-[2px] w-16 bg-[var(--color-accent)] mb-8"
            />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-prose">
              {body}
            </p>
          </div>

          {/* RIGHT */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="uppercase tracking-wide text-xs text-white/50 mb-4 font-medium">
              Direkt erreichbar in:
            </p>

            <ul className="flex flex-wrap gap-2">
              {serviceArea.map((city, i) => {
                const isPrimary =
                  city === primaryLocation || (i === 0 && !serviceArea.includes(primaryLocation));
                return (
                  <motion.li
                    key={city}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
                  >
                    <span
                      className={
                        isPrimary
                          ? 'inline-block bg-[var(--color-accent)] text-white border border-[var(--color-accent)] text-sm px-4 py-2 rounded-full font-medium'
                          : 'inline-block bg-transparent border border-white/30 text-white/90 hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-white transition-colors duration-300 text-sm px-4 py-2 rounded-full cursor-default'
                      }
                    >
                      {city}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            {/* Stats row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
              {stats.map((stat, i) => (
                <span key={stat} className="flex items-center gap-x-5">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-[var(--color-accent)]">
                      ·
                    </span>
                  )}
                  <span>{stat}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
