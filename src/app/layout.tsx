import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Inter, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BackToTop from "./_components/BackToTop";
import { X_URL } from "./_components/contact-info";
import GoogleTag from "./_components/GoogleTag";
import OpenAiPixel from "./_components/OpenAiPixel";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-barlow",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-mono",
});

const SITE_NAME = "River City Digital Co.";
const SITE_URL = "https://rivercitydigitalco.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Family-Owned Digital Marketing Agency`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Family-owned marketing agency combining Google SEO with AI search visibility. Custom websites, local SEO, Google Ads, Meta Ads. Personally handled.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  generator: "Next.js",
  keywords: [
    "Digital marketing",
    "SEO",
    "AI search visibility",
    "Google Business Profile",
    "Local SEO",
    "Website design",
    "Google Ads",
  ],
  icons: {
    icon: [
      { url: "/assets/favicon.webp", type: "image/webp" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: `${SITE_NAME} | Be the business they find. The one they choose.`,
    description:
      "Family-owned marketing agency. Custom websites, local SEO, AI search visibility. Personally handled.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Be the business they find. The one they choose.`,
    description:
      "Family-owned marketing agency. Custom websites, local SEO, AI search visibility.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* Our own profiles elsewhere, for the business schema. */
const SAME_AS = [X_URL];

const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/river-city-digital-logo-navy.png`,
  email: "hello@rivercitydigitalco.com",
  sameAs: SAME_AS,
  address: {
    "@type": "PostalAddress",
    addressLocality: "St. Louis",
    addressRegion: "MO",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Greater St. Louis Metropolitan Area",
  },
};

const LOCAL_BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}#business`,
  name: SITE_NAME,
  url: SITE_URL,
  email: "hello@rivercitydigitalco.com",
  sameAs: SAME_AS,
  image: `${SITE_URL}/assets/river-city-digital-logo-navy.png`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "St. Louis",
    addressRegion: "MO",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.627,
    longitude: -90.1994,
  },
  areaServed: [
    { "@type": "City", name: "St. Louis" },
    { "@type": "City", name: "Clayton" },
    { "@type": "City", name: "Chesterfield" },
    { "@type": "City", name: "O'Fallon" },
    { "@type": "City", name: "St. Charles" },
    { "@type": "City", name: "Kirkwood" },
    { "@type": "City", name: "Webster Groves" },
    { "@type": "City", name: "Ballwin" },
    { "@type": "City", name: "Wentzville" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${barlow.variable} ${mono.variable}`}>
      <head>
        <script
          async
          src="https://ob.sornavellon.com/i/47e0b36dd9e5281ea505400cf48dc99c.js"
          className="ct_clicktrue"
        />

        <script src="https://script.crazyegg.com/pages/scripts/0022/1041.js" async />

        {/* Alpha SEO: Google Analytics, Tag Manager and search verification. */}
        <script src="https://www.googletagmanager.com/gtag/js?id=G-QJ0E3LB3BD" async />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-QJ0E3LB3BD');
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`,
          }}
        />
        <script src="https://www.googletagmanager.com/gtm.js?id=GTM-5Z42J9RF" async />

        {/* Autopilot SEO (Frank). It reads one settings file for the page and applies the title, description,
            image text and schema that are switched on in Frank's portal. While "Engaged" is off there it changes
            nothing. See "Autopilot SEO install code" in AGENTS.md before changing homepage titles in code. */}
        <script
          id="flex-runtime"
          src="https://app.franklayer.com/js/flex-2.0.0.min.js"
          data-uuid="NmIyOTk2OGU3OTAxNjViMGM5MGZhYzg4"
          async
        />

        <meta name="msvalidate.01" content="497566C831E8FDD23DCD2BA9EE408E24" />
        <meta name="google-site-verification" content="RcLSHaS6xLizUbLJQNo6FMab-192hfAsfW4SUR3bXYI" />
      </head>
      <GoogleTag />
      <OpenAiPixel />
      <body>
        <noscript>
          <iframe
            src="https://ob.sornavellon.com/ns/47e0b36dd9e5281ea505400cf48dc99c.html?ch="
            width="0"
            height="0"
            style={{ display: "none" }}
            title="ClickCease fraud prevention"
          />
        </noscript>
        <a href="#main" className="skip-link">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_LD) }}
        />
        <ViewTransition
          enter="rcd-page-enter"
          exit="rcd-page-exit"
          default="none"
        >
          {children}
        </ViewTransition>
        <BackToTop />
      </body>
    </html>
  );
}
