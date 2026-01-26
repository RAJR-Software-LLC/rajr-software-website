import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAJR Software LLC - Custom Software Development",
  description:
    "Professional software development services for businesses and non-profits. Custom solutions, consulting, and ongoing support.",
  generator: "v0.app",
  metadataBase: new URL("https://rajrsoftware.com"),
  openGraph: {
    title: "RAJR Software LLC - Custom Software Development",
    description:
      "Professional software development services for businesses and non-profits. Custom solutions, consulting, and ongoing support.",
    url: "https://rajrsoftware.com",
    siteName: "RAJR Software LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RAJR Software LLC - Custom Software Development",
    description:
      "Professional software development services for businesses and non-profits.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1a2e",
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _inter = Inter({ subsets: ["latin"] });
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="font-sans dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="stylesheet" href="https://use.typekit.net/nyh4lgz.css" />
        {/* Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "RAJR Software LLC",
              url: "https://rajrsoftware.com",
              description:
                "Professional software development services for businesses and non-profits",
              email: "hello@rajrsoftware.com",
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-90CKPNCVEK"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-90CKPNCVEK', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  );
}
