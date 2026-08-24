import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { site } from "@/data/site";
import { JsonLd, localBusinessSchema, websiteSchema } from "@/lib/schema";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Plumber in Portlaoise, Co. Laois | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IE",
    siteName: site.name,
    title: `${site.name} — Plumbing & Heating in Portlaoise, Co. Laois`,
    description: site.metaDescription,
    url: site.url,
    images: [
      {
        url: "/images/bathroom-shower.jpg",
        width: 1536,
        height: 971,
        alt: "Bathroom fitted out by KS Plumbing Services, Portlaoise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Plumbing & Heating in Portlaoise, Co. Laois`,
    description: site.metaDescription,
    images: ["/images/bathroom-shower.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#071521",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IE"
      className={`${inter.variable} ${archivo.variable}`}
      // The inline script below adds a `js` class before React hydrates, so the
      // server and client markup differ here by design. Suppression applies to
      // this element only.
      suppressHydrationWarning
    >
      <head>
        {/*
          Marks scripting as available before first paint, so the scroll-reveal
          styles only ever hide content that JavaScript can actually reveal.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-navy-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCTA />
        <JsonLd data={[localBusinessSchema, websiteSchema]} />
      </body>
    </html>
  );
}
