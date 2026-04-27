'use client';

import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { AboutProps } from './_interfaces';

/**
 * CraftStoryAbout — asymmetric 12-col grid. Left: photo collage with the
 * Spenglerei werkstatt photo as the base + the Treppenbau-Familie photo
 * overlapping bottom-right. Right: eyebrow / headline / paragraphs split on
 * \n\n / value pills with terrakotta border-left / animated year counter
 * (1900 → foundedYear) triggered when in view via requestAnimationFrame.
 */
export default function CraftStoryAbout({
  eyebrow,
  headline,
  body,
  values,
  foundedYear,
  images,
}: AboutProps) {
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const counterInView = useInView(counterRef, { once: true, margin: '-80px' });
  const [currentYear, setCurrentYear] = useState(1900);

  useEffect(() => {
    if (!counterInView) return;
    const start = 1900;
    const end = foundedYear;
    const duration = 1500;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOut cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (end - start) * eased);
      setCurrentYear(value);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [counterInView, foundedYear]);

  const paragraphs = body.split('\n\n');

  return (
    <section
      id="ueber-uns"
      className="bg-[var(--color-neutral-50)] py-[var(--section-py-lg)] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT — photo collage */}
          <div className="col-span-12 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative pb-16 lg:pb-20"
            >
              <Image
                src={images.werkstatt.src}
                width={640}
                height={400}
                alt="Spenglerei-Werkstatt der Dachdeckerei Brandlmeier in Odelzhausen"
                className="h-auto w-full rounded-[var(--radius-card)] shadow-[var(--shadow-md)]"
              />
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                className="absolute -bottom-12 -right-6 w-3/5 lg:-right-12"
              >
                <Image
                  src={images.familie.src}
                  width={400}
                  height={280}
                  alt="Franz Brandlmeier mit Sohn und Kundin im Beratungsgespräch"
                  className="h-auto w-full rounded-[var(--radius-card)] border-4 border-[var(--color-neutral-50)] shadow-[var(--shadow-lg)]"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT — story content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="col-span-12 lg:col-span-6 lg:col-start-7"
          >
            <p className="mb-4 text-sm uppercase tracking-wide text-[var(--color-accent)]">
              {eyebrow}
            </p>
            <h2 className="mb-8 font-[var(--font-display)] text-4xl tracking-[-0.02em] text-[var(--color-neutral-900)] sm:text-5xl">
              {headline}
            </h2>

            {paragraphs.map((para, i) => (
              <p
                key={i}
                className="mb-5 max-w-prose text-base leading-relaxed text-[var(--color-neutral-700)] sm:text-lg"
              >
                {para}
              </p>
            ))}

            {/* Value pills — solid bg, terrakotta border-left, NOT glassmorphism */}
            <div className="mt-10 flex flex-wrap gap-3">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-[var(--radius-base)] border-l-2 border-[var(--color-accent)] bg-[var(--color-neutral-100)] px-4 py-2 text-sm text-[var(--color-neutral-800)]"
                >
                  {value}
                </span>
              ))}
            </div>

            {/* Animated year counter */}
            <p className="mt-12 text-base text-[var(--color-neutral-700)]">
              Seit{' '}
              <span
                ref={counterRef}
                className="font-[var(--font-display)] text-5xl font-bold text-[var(--color-accent)]"
              >
                {currentYear}
              </span>{' '}
              in Odelzhausen.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
