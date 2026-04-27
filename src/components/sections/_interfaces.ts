/**
 * Shared section prop interfaces for Dachdeckerei Brandlmeier.
 *
 * Each of the 8 custom sections is implemented by a parallel agent
 * during Phase 2. The interfaces below describe the EXACT data shape
 * each component receives from `@/data/site-data`.
 *
 * Convention: components are server components by default; they may
 * mark themselves "use client" if they use framer-motion / window APIs.
 */

import type { SiteData, Service, Project, Testimonial, TrustBarItem } from '@/data/site-data';

/** TrustBar (libraryPath: trust/TrustBar) — small horizontal item bar above the hero. */
export interface TrustBarProps {
  items: TrustBarItem[];
}

/** CinematicHero — full-bleed hero with Ken-Burns + parallax. */
export interface HeroProps {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: { src: string; alt: string; width: number; height: number };
}

/** WerkstattServices — editorial vertical inventory layout, 8 services. */
export interface ServicesProps {
  headline: string;
  subheadline: string;
  items: Service[];
}

/** EditorialPortfolio — asymmetric magazine grid, 6 projects + image refs. */
export interface PortfolioProps {
  headline: string;
  projects: Project[];
  images: { src: string; alt: string; width: number; height: number }[];
}

/** CraftStoryAbout — asymmetric story + photo collage + animated year counter. */
export interface AboutProps {
  eyebrow: string;
  headline: string;
  body: string;
  values: string[];
  foundedYear: number;
  images: SiteData['about']['images'];
}

/** VoicesTestimonials — featured quote + asymmetric secondary cards. */
export interface TestimonialsProps {
  headline: string;
  items: Testimonial[];
  rating: { score: number; count: number };
}

/** LandkreisMap — dark-background local SEO with service area pills. */
export interface LocalSeoProps {
  eyebrow: string;
  headline: string;
  body: string;
  serviceArea: string[];
  stats: string[];
  primaryLocation: string;
}

/** DirectContact — split contact with editorial form + Google Map. */
export interface ContactProps {
  eyebrow: string;
  headline: string;
  subheadline: string;
  phone: string;
  phoneTel: string;
  emergencyNote: string;
  email: string;
  address: { street: string; plz: string; city: string };
  openingHours: string;
  inquiryOptions: string[];
  googleMapsEmbedUrl: string;
}

/** EmergencyStickyBar — terrakotta sticky bottom bar (mobile + desktop after scroll). */
export interface StickyBarProps {
  text: string;
  phoneLabel: string;
  phoneTel: string;
}
