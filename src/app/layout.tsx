import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import Analytics from "@/components/AnalyticsLoader";
import { siteConfig } from "@/config/site";

const figtree = Figtree({
 variable: "--font-figtree",
 subsets: ["latin"],
 weight: ["400", "500", "600", "700"],
 display: "swap",
});

// Display face for H1/H2 with an italic accent word (kit v3, mood A).
const fraunces = Fraunces({
 variable: "--font-display",
 subsets: ["latin"],
 weight: ["500", "600"],
 style: ["normal", "italic"],
 display: "swap",
 preload: false,
});

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

export const metadata: Metadata = {
 metadataBase: new URL(siteConfig.url),
 title: {
  template: "%s | Dr. Varadharajan V",
  default: "Surgical Oncologist in Chennai | Dr Varadharajan V",
 },
 description:
  "Surgical oncologist in Chennai for breast, GI, gynecologic, thoracic and peritoneal cancers. Laparoscopic, robotic and HIPEC surgery at Iswarya Hospital, Tharamani.",
 openGraph: {
  siteName: "Dr. Varadharajan V",
  type: "website",
  locale: "en_IN",
  images: [{ url: "/og/og-default.webp", width: 1200, height: 630 }],
 },
 twitter: {
  card: "summary_large_image",
 },
 ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
  ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
  : {}),
 ...(allowIndexing ? {} : { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
 themeColor: "#2e6f8e",
};

export default function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 return (
  <html
   lang="en-IN"
   data-scroll-behavior="smooth"
   className={`${figtree.variable} ${fraunces.variable} h-full antialiased`}
  >
   <body className="min-h-full flex flex-col">
    <a
     href="#main-content"
     className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-black"
    >
     Skip to content
    </a>
    <Header />
    <main id="main-content" className="flex-1 flex flex-col">{children}</main>
    <Footer />
    <MobileStickyBar />
    <Analytics />
        {/* Vercel Web Analytics: cookieless, no personal data, counts every
            visit regardless of the cookie banner. GA4 stays consent-based. */}
        <Script id="vercel-web-analytics" strategy="lazyOnload">
          {`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};`}
        </Script>
        <Script src="/_vercel/insights/script.js" strategy="lazyOnload" />
   </body>
  </html>
 );
}
