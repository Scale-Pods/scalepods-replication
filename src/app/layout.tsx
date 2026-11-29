import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Script from "next/script";
import ChatbotLoader from "@/components/ui/ChatbotLoader";
import ClarityProvider from "@/components/ui/ClarityProvider";
import MetaPageViewTracker from "@/components/analytics/MetaPageViewTracker";

const inter = localFont({
  src: [
    { path: "../fonts/inter/Inter-Regular.woff2",  weight: "400", style: "normal" },
    { path: "../fonts/inter/Inter-Italic.woff2",   weight: "400", style: "italic" },
    { path: "../fonts/inter/Inter-Medium.woff2",   weight: "500", style: "normal" },
    { path: "../fonts/inter/Inter-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter/Inter-Bold.woff2",     weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "../fonts/instrument-serif/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif/InstrumentSerif-Italic.woff2",  weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

import { ThemeProvider } from "@/components/providers/ThemeProvider";
import type { Viewport } from "next";
import JsonLd from "@/components/SEO/JsonLd";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#04070D" },
  ],
};


export const metadata: Metadata = {
  metadataBase: new URL("https://www.scalepods.co"),
  alternates: {
    canonical: "https://www.scalepods.co",
  },
  title: "ScalePods — Growth, Automated.",
  description:
    "We build AI-powered workflow automation solutions that automate repetitive work, reduce operational overhead, and help lean teams scale without unnecessary complexity.",
  keywords: [
    "workflow automation",
    "ai workflow automation",
    "sales automation",
    "ai automation services",
    "workflow automation platform",
    "enterprise process automation",
    "marketing automation",
    "IT operations automation",
    "business workflow automation",
    "intelligent workflow automation",
    "enterprise workflow automation",
    "AI business process automation",
    "AI automation",
    "AI agents",
    "ScalePods"
  ],
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "ScalePods — Growth, Automated.",
    description: "Automate the Busywork. Unlock Growth.",
    url: "https://www.scalepods.co",
    siteName: "ScalePods",
    type: "website",
    images: [
      {
        url: "/scalepods-logo.png",
        width: 1200,
        height: 630,
        alt: "ScalePods Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ScalePods — Growth, Automated.",
    description: "Automate the Busywork. Unlock Growth.",
    images: ["/scalepods-logo.png"],
  },
  verification: {
    google: "8aOPEFl4dWIxTJhXRiL12CxEUluEWB2sWfejshT_d8k",
  },
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.scalepods.co/#organization",
      "name": "ScalePods",
      "url": "https://www.scalepods.co",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://www.scalepods.co/#logo",
        "url": "https://www.scalepods.co/scalepods-logo.png",
        "caption": "ScalePods Logo"
      },
      "image": {
        "@id": "https://www.scalepods.co/#logo"
      },
      "sameAs": [
        "https://www.linkedin.com/company/scalepods-co/",
        "https://www.instagram.com/scalepods.co/"
      ],
      "email": "info@scalepods.co",
      "description": "Architecting the future of enterprise operations through autonomous Agentic AI ecosystems."
    },
    {
      "@type": "WebSite",
      "@id": "https://www.scalepods.co/#website",
      "url": "https://www.scalepods.co",
      "name": "ScalePods",
      "publisher": {
        "@id": "https://www.scalepods.co/#organization"
      },
      "description": "Architecting the future of enterprise operations through autonomous Agentic AI ecosystems."
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <JsonLd data={globalSchema} />

      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${instrumentSerif.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}
      >

        {/* Google Tag Manager (deferred to lazyOnload to protect mobile/desktop TBT) */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5FFD5XBQ');`,
          }}
        />

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5FFD5XBQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Meta Pixel is now managed in Google Tag Manager (GTM-5FFD5XBQ) —
            do NOT re-add it here or it will double-fire (duplicate Pixel ID). */}

        {/* Google Analytics 4 (GA4 - Measurement ID: G-MKXW098PHJ) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MKXW098PHJ"
          strategy="lazyOnload"
        />
        <Script
          id="google-analytics-ga4"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', 'G-MKXW098PHJ', {
                page_path: window.location.pathname,
                send_page_view: true
              });
            `,
          }}
        />

        <ThemeProvider>
          <ClarityProvider />
          <MetaPageViewTracker />
          <Navbar />
          {children}
          <Footer />
          
          {/* Scalepods Chatbot Integration */}
          <ChatbotLoader />
        </ThemeProvider>
      </body>
    </html>
  );
}
