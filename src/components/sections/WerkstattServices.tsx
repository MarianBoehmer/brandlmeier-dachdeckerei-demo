'use client';

import { motion } from 'framer-motion';
import type { ServicesProps } from './_interfaces';

/**
 * WerkstattServices — editorial vertical inventory layout for 8 services.
 * 12-column grid rows: number / title / shortDescription. Hover slides the
 * row, reveals an accent underline and the long description (desktop ≥lg).
 * IntersectionObserver-driven fade-up via framer-motion whileInView.
 * "Weitere Leistungen" eyebrow break inserted between services 4 and 5.
 */
export default function WerkstattServices({
  headline,
  subheadline,
  items,
}: ServicesProps) {
  return (
    <section className="bg-[var(--color-neutral-50)] py-[var(--section-py-lg)] sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header — left-aligned, eyebrow + headline + subheadline */}
        <header className="mb-16 max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-wide text-[var(--color-accent)]">
            Was wir am Dach machen
          </p>
          <h2 className="font-[var(--font-display)] text-4xl font-bold tracking-[-0.02em] text-[var(--color-neutral-900)] sm:text-5xl lg:text-6xl">
            {headline}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--color-neutral-600)]">
            {subheadline}
          </p>
        </header>

        {/* Service list */}
        <ul className="divide-y divide-[var(--color-neutral-200)] border-y border-[var(--color-neutral-200)]">
          {items.map((service, i) => {
            const number = String(i + 1).padStart(2, '0');
            return (
              <li key={service.title}>
                {/* Insert section break between item index 3 and 4 */}
                {i === 4 && (
                  <div className="border-b border-[var(--color-neutral-200)] py-6">
                    <p className="text-sm uppercase tracking-wide text-[var(--color-accent)]">
                      Weitere Leistungen
                    </p>
                  </div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: 'easeOut',
                  }}
                  className="group relative cursor-default py-8 lg:py-10"
                >
                  <div className="grid grid-cols-12 gap-4 transition-transform duration-300 ease-out group-hover:translate-x-2 lg:gap-8">
                    {/* Number */}
                    <div className="col-span-2 lg:col-span-1">
                      <span className="font-[var(--font-display)] text-2xl font-medium text-[var(--color-accent)]">
                        {number}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="col-span-10 font-[var(--font-display)] text-2xl text-[var(--color-neutral-900)] lg:col-span-5 lg:text-3xl">
                      {service.title}
                    </h3>

                    {/* Short description */}
                    <p className="col-span-12 text-base leading-relaxed text-[var(--color-neutral-600)] lg:col-span-6">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Animated accent underline */}
                  <div className="mt-6 h-[2px] origin-left scale-x-0 bg-[var(--color-accent)] transition-transform duration-500 ease-out group-hover:scale-x-100" />

                  {/* Full description — desktop reveal on hover */}
                  <div className="mt-0 hidden grid-cols-12 gap-8 lg:grid">
                    <div className="col-span-1" />
                    <div className="col-span-11 max-h-0 overflow-hidden opacity-0 transition-all duration-500 ease-out group-hover:mt-5 group-hover:max-h-48 group-hover:opacity-100">
                      <p className="max-w-3xl text-base leading-relaxed text-[var(--color-neutral-700)]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
