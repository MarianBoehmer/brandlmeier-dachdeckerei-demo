import { siteData } from '@/data/site-data';
import TrustBar from '@/components/sections/TrustBar';
import CinematicHero from '@/components/sections/CinematicHero';
import WerkstattServices from '@/components/sections/WerkstattServices';
import EditorialPortfolio from '@/components/sections/EditorialPortfolio';
import CraftStoryAbout from '@/components/sections/CraftStoryAbout';
import VoicesTestimonials from '@/components/sections/VoicesTestimonials';
import LandkreisMap from '@/components/sections/LandkreisMap';
import DirectContact from '@/components/sections/DirectContact';

export default function HomePage() {
  return (
    <>
      <TrustBar items={siteData.trustBarItems} />

      <CinematicHero
        eyebrow={siteData.hero.eyebrow}
        headline={siteData.hero.headline}
        subheadline={siteData.hero.subheadline}
        primaryCtaLabel={siteData.hero.primaryCtaLabel}
        primaryCtaHref={siteData.hero.primaryCtaHref}
        secondaryCtaLabel={siteData.hero.secondaryCtaLabel}
        secondaryCtaHref={siteData.hero.secondaryCtaHref}
        image={siteData.hero.image}
      />

      <WerkstattServices
        headline={siteData.services.headline}
        subheadline={siteData.services.subheadline}
        items={siteData.services.items}
      />

      <EditorialPortfolio
        headline={siteData.portfolio.headline}
        projects={siteData.portfolio.projects}
        images={siteData.portfolio.images}
      />

      <CraftStoryAbout
        eyebrow={siteData.about.eyebrow}
        headline={siteData.about.headline}
        body={siteData.about.body}
        values={siteData.about.values}
        foundedYear={siteData.site.foundedYear}
        images={siteData.about.images}
      />

      <VoicesTestimonials
        headline={siteData.testimonials.headline}
        items={siteData.testimonials.items}
        rating={{
          score: siteData.site.googleReviewScore,
          count: siteData.site.googleReviewCount,
        }}
      />

      <LandkreisMap
        eyebrow={siteData.localSeo.eyebrow}
        headline={siteData.localSeo.headline}
        body={siteData.localSeo.body}
        serviceArea={siteData.localSeo.serviceArea}
        stats={siteData.localSeo.stats}
        primaryLocation={siteData.site.address.city}
      />

      <DirectContact
        eyebrow={siteData.contact.eyebrow}
        headline={siteData.contact.headline}
        subheadline={siteData.contact.subheadline}
        phone={siteData.site.phone}
        phoneTel={siteData.site.phoneTel}
        emergencyNote="24 Stunden bei Sturmschäden"
        email={siteData.site.email}
        address={siteData.site.address}
        openingHours={siteData.site.openingHoursShort}
        inquiryOptions={siteData.contact.inquiryOptions}
        googleMapsEmbedUrl={siteData.site.googleMapsEmbedUrl}
      />
    </>
  );
}
