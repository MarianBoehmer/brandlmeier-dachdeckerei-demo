'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { PortfolioProps } from './_interfaces';

/**
 * EditorialPortfolio — magazine-style asymmetric grid for 6 projects.
 * Hero tile (project 0) spans 7 cols / 3 rows on desktop; remaining 5
 * tiles fill the right side in irregular spans. Each tile fades + scales
 * in on viewport entry, image scale 1.04 on hover (no scale-105),
 * tradeCategory pill shifts to terrakotta on hover. No backdrop-blur.
 *
 * Note: parallax-per-image was scoped out to avoid 6 parallel useScroll
 * subscriptions; the scroll-triggered fade/scale stagger gives the
 * required entrance feel without the perf hit.
 */
export default function EditorialPortfolio({
  headline,
  projects,
  images,
}: PortfolioProps) {
  // Asymmetric layout per project index (matches blueprint spec)
  const layoutClasses = [
    'col-span-12 row-span-3 lg:col-span-7', // 0 — hero tile
    'col-span-6 row-span-2 lg:col-span-5', // 1
    'col-span-6 row-span-1 lg:col-span-5', // 2
    'col-span-6 row-span-2 lg:col-span-3', // 3
    'col-span-6 row-span-2 lg:col-span-4', // 4
    'col-span-12 row-span-1 lg:col-span-5', // 5
  ];

  return (
    <section className="bg-[var(--color-neutral-50)] py-[var(--section-py-lg)] sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header — left-aligned */}
        <header className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm uppercase tracking-wide text-[var(--color-accent)]">
            Referenzen aus der Region
          </p>
          <h2 className="font-[var(--font-display)] text-4xl tracking-[-0.02em] text-[var(--color-neutral-900)] sm:text-5xl">
            {headline}
          </h2>
        </header>

        {/* Asymmetric grid */}
        <div className="grid auto-rows-[180px] grid-cols-12 gap-3 lg:auto-rows-[200px] lg:gap-5">
          {projects.slice(0, 6).map((project, i) => {
            // Rotate fallback images across tiles since per-project images aren't ready
            const fallbackImage = images[i % images.length];
            const altText = `${project.title}, ${project.location}`;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, scale: 1.02 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: 'easeOut',
                }}
                className={`group relative cursor-default overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-neutral-300)] ${layoutClasses[i]}`}
              >
                {/* Image */}
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <Image
                    src={fallbackImage.src}
                    alt={altText}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                {/* Bottom gradient overlay (solid stops, no blur) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/85"
                />

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="mb-3 inline-block bg-white/15 px-3 py-1 text-xs uppercase tracking-wide text-white transition-colors duration-[240ms] group-hover:bg-[var(--color-accent)]">
                    {project.tradeCategory}
                  </span>
                  <h3 className="font-[var(--font-display)] text-xl text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">{project.location}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
