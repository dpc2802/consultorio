import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "../config/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lady Yuliana Flórez M. | Fonoaudióloga - Audióloga",
  description: "Especialista en audiología clínica y adaptación de audífonos de última tecnología.",
  keywords: [`audióloga ${siteConfig.city}`, `audífonos ${siteConfig.city}`, "pérdida auditiva", "tinnitus", "adaptación audífonos"],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: `Audióloga especialista en adaptación de audífonos en ${siteConfig.city}. Evaluación auditiva gratuita.`,
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "MedicalBusiness"],
    "medicalSpecialty": "Audiology",
    "name": siteConfig.name,
    "telephone": siteConfig.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address,
      "addressLocality": siteConfig.city,
      "addressCountry": "CO"
    },
    "openingHours": "Mo-Sa 08:00-18:00",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": siteConfig.rating,
      "reviewCount": "800"
    }
  };

  return (
    <html lang="es">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.44.0/tabler-icons.min.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
