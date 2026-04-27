'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { StickyBarProps } from './_interfaces';

/**
 * EmergencyStickyBar — terrakotta sticky bottom bar.
 * Distinctive: on mobile it's always present (above the safe-area inset),
 * on desktop it slides in only after the user has scrolled past 50% of the
 * viewport height — keeps the hero clean but stays one tap away once a
 * visitor is committed to reading.
 */

const STORAGE_KEY = 'brandlmeier-sticky-closed';

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WarnIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

export default function EmergencyStickyBar({ text, phoneLabel, phoneTel }: StickyBarProps) {
  const [mounted, setMounted] = useState(false);
  const [isClosed, setIsClosed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Mount + read localStorage
  useEffect(() => {
    setMounted(true);
    if (typeof window === 'undefined') return;

    if (window.localStorage.getItem(STORAGE_KEY) === 'true') {
      setIsClosed(true);
      return;
    }

    const mq = window.matchMedia('(max-width: 767px)');
    const updateMobile = () => setIsMobile(mq.matches);
    updateMobile();
    mq.addEventListener('change', updateMobile);

    return () => {
      mq.removeEventListener('change', updateMobile);
    };
  }, []);

  // Scroll listener for desktop
  useEffect(() => {
    if (!mounted || isClosed) return;

    if (isMobile) {
      setIsVisible(true);
      return;
    }

    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.5);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted, isMobile, isClosed]);

  function closeBar() {
    setIsClosed(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, 'true');
    }
  }

  // Avoid SSR mismatch — only render after mount
  if (!mounted || isClosed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="sticky-bar"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-accent)] text-white shadow-lg"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          role="region"
          aria-label="Notdienst-Hinweis"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="hidden sm:inline-flex shrink-0" aria-hidden="true">
                <WarnIcon />
              </span>
              <p className="text-sm sm:text-base font-medium truncate">{text}</p>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <a
                href={`tel:${phoneTel}`}
                className="inline-flex items-center gap-2 bg-white text-[var(--color-accent)] px-3 sm:px-4 py-2 font-semibold text-sm hover:bg-[var(--color-neutral-100)] transition-colors"
                style={{ borderRadius: 'var(--radius-button)' }}
              >
                <PhoneIcon />
                <span>{phoneLabel}</span>
              </a>
              <button
                type="button"
                onClick={closeBar}
                aria-label="Notdienst-Hinweis schließen"
                className="text-white/70 hover:text-white p-2 transition-colors flex items-center justify-center"
                style={{ minWidth: '40px', minHeight: '40px' }}
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
