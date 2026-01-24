import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import "./globals.css"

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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        
        {/* Firebase Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-90CKPNCVEK"></script>
        <script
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
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
