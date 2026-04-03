import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ScrollProgress from "@/components/ScrollProgress";
import MobileBottomBar from "@/components/MobileBottomBar";
import { SITE_CONFIG } from "@/lib/data";
import Script from "next/script";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4A7C2F",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "MRK Foods Private Limited — India's Most Trusted Food Import Partner Since 1997",
    template: "%s | MRK Foods Private Limited",
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: "MRK Foods Private Limited", url: SITE_CONFIG.url }],
  creator: "MRK Foods Private Limited",
  publisher: "MRK Foods Private Limited",
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "MRK Foods Private Limited — India's Most Trusted Food Import Partner",
    description: SITE_CONFIG.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MRK Foods Private Limited" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MRK Foods Private Limited",
    description: SITE_CONFIG.description,
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: SITE_CONFIG.url },
  verification: { google: "your-google-verification-code" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MRK Foods Private Limited",
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/logo.png`,
  description: SITE_CONFIG.description,
  foundingDate: SITE_CONFIG.founded,
  telephone: `+91-1800-889-3701`,
  email: SITE_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vijay House, Ground Floor, Devidayal Compound, Near Samriddhi Garden",
    addressLocality: "Bhandup West",
    addressRegion: "Maharashtra",
    postalCode: "400078",
    addressCountry: "IN",
  },
  sameAs: Object.values(SITE_CONFIG.social),
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-1800-889-3701",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English","Hindi"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-22-2594-3580",
      contactType: "sales",
      areaServed: "IN",
    },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: "MRK Foods Private Limited",
  url: SITE_CONFIG.url,
  telephone: "+91-1800-889-3701",
  description: SITE_CONFIG.description,
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vijay House, Ground Floor, Devidayal Compound, Near Samriddhi Garden",
    addressLocality: "Bhandup West",
    addressRegion: "Maharashtra",
    postalCode: "400078",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    opens: "09:00",
    closes: "18:30",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.1456,
    longitude: 72.9385,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased overflow-x-hidden md:pb-0 pb-[54px]">
        <Script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          strategy="afterInteractive"
        />
        <Script
          id="local-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
          strategy="afterInteractive"
        />
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingButtons />
        <MobileBottomBar />
      </body>
    </html>
  );
}
