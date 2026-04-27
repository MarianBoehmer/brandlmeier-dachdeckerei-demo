import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { siteData } from '@/data/site-data';
import MainNav from '@/components/layout/MainNav';
import Footer from '@/components/layout/Footer';
import EmergencyStickyBar from '@/components/sections/EmergencyStickyBar';

export const metadata: Metadata = {
  title: {
    default: siteData.seo.metaTitle,
    template: '%s · Dachdeckerei Brandlmeier',
  },
  description: siteData.seo.metaDescription,
  keywords: siteData.seo.keywords,
  metadataBase: new URL(`https://${siteData.site.domain}`),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    title: siteData.seo.metaTitle,
    description: siteData.seo.metaDescription,
    siteName: siteData.site.name,
    url: `https://${siteData.site.domain}`,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#2A2118',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        {/* Satoshi via Fontshare — Anti-AI rule: NO Inter. */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: siteData.seo.jsonLdString }}
        />
      </head>
      <body className="bg-surface text-primary antialiased">
        <MainNav />
        <main id="main">{children}</main>
        <Footer />
        <EmergencyStickyBar
          text={siteData.stickyBar.text}
          phoneLabel={siteData.stickyBar.phoneLabel}
          phoneTel={siteData.stickyBar.phoneTel}
        />
      </body>
    </html>
  );
}
