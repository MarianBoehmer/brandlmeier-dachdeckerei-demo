'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { HeroProps } from './_interfaces';

/**
 * CinematicHero — full-bleed Bauernhof background with Ken-Burns,
 * parallax fade-out on headline, bottom-left anchored copy,
 * primary terrakotta CTA + outlined Notdienst phone CTA with
 * pulsing terrakotta dot. Floating Meisterbetrieb badge top-right
 * (desktop only). Scroll chevron at bottom (hidden on mobile).
 */
export default function CinematicHero({
  eyebrow,
  headline,
  subheadline,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  image,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Parallax: track scroll over the hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.4]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[var(--color-neutral-900)]"
    >
      {/* Background image with parallax + Ken-Burns */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.06 }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeOut',
          }}
          className="relative h-full w-full"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Bottom gradient overlay (solid stops, not a generic dark wash) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(20,15,10,0.85) 0%, rgba(20,15,10,0.4) 50%, rgba(0,0,0,0.05) 100%)',
        }}
      />

      {/* Top-right floating trust badge (desktop only) — small badge, not a glass surface */}
      <div className="pointer-events-none absolute right-6 top-6 hidden md:block">
        <span className="inline-block border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/85">
          Meisterbetrieb · Innung Oberbayern
        </span>
      </div>

      {/* Content — bottom-left anchored */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-6 pb-20 sm:pb-28">
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-white/70 sm:text-sm">
            {eyebrow}
          </p>
          <h1 className="mb-6 font-[var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {headline}
          </h1>
          <p className="mb-10 max-w-xl text-base leading-relaxed text-white/85 sm:text-xl">
            {subheadline}
          </p>

          <div className="flex flex-wrap gap-4">
            {/* Primary CTA — terrakotta */}
            <Link
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-accent)] px-7 py-4 text-base font-medium text-white transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
            >
              <span>{primaryCtaLabel}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path
                  d="M3 9h11M10 4l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            {/* Secondary CTA — outlined Notdienst */}
            <a
              href={secondaryCtaHref}
              className="group relative inline-flex items-center gap-3 rounded-[var(--radius-button)] border-2 border-white/60 bg-transparent px-7 py-4 text-base font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              <span className="relative inline-flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
              </span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden
              >
                <path
                  d="M4.5 3.5c0 6.5 4.5 11 11 11l1.5-3-3.5-1.5-1.5 1.5c-2 -1-3.5-2.5-4.5-4.5l1.5-1.5L7.5 2 4.5 3.5z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{secondaryCtaLabel}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: [0.4, 1, 0.4], y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M6 9l6 6 6-6"
            stroke="white"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </section>
  );
}
