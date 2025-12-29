import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { JsonLd } from "@/components/json-ld"
import { generateOrganizationSchema, generateWebsiteSchema } from "@/lib/schema"
import { AuthProvider } from "@/components/auth-provider"
import { QueryProvider } from "@/lib/query-provider"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Artefact - Premium Handcrafted Products | Wallets, Bags, Caps & Bracelets",
    template: "%s | Artefact",
  },
  description:
    "Shop premium handcrafted products at Artefact. Discover curated luxury wallets, handmade bags, caps, and bracelets. Free shipping on orders over $75. Quality craftsmanship guaranteed.",
  keywords: [
    "premium products",
    "handcrafted goods",
    "luxury wallets",
    "handmade bags",
    "designer caps",
    "artisan bracelets",
    "premium leather",
    "quality craftsmanship",
    "online shopping",
    "e-commerce",
  ],
  authors: [{ name: "Artefact" }],
  creator: "Artefact",
  publisher: "Artefact",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Artefact",
    title: "Artefact - Premium Handcrafted Products",
    description:
      "Shop premium handcrafted products at Artefact. Discover curated luxury wallets, handmade bags, caps, and bracelets.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Artefact - Premium Handcrafted Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artefact - Premium Handcrafted Products",
    description:
      "Shop premium handcrafted products at Artefact. Discover curated luxury wallets, handmade bags, caps, and bracelets.",
    images: ["/og-image.jpg"],
    creator: "@artefact",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "e-commerce",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={generateOrganizationSchema()} />
        <JsonLd data={generateWebsiteSchema()} />
      </head>
      <body className={`font-sans antialiased`}>
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
        <Analytics />
      </body>
    </html>
  )
}
