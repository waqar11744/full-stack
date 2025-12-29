import type { Metadata } from "next"
import { products } from "@/lib/products"
import { generateItemListSchema, generateBreadcrumbSchema } from "@/lib/schema"
import { JsonLd } from "@/components/json-ld"
import { ShopPageClient } from "@/components/shop-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Shop Premium Products",
  description:
    "Browse our curated collection of premium handcrafted products. Shop luxury wallets, handmade bags, designer caps, and artisan bracelets. Free shipping on orders over $75.",
  keywords: [
    "shop online",
    "premium products",
    "handcrafted goods",
    "luxury wallets",
    "handmade bags",
    "designer caps",
    "artisan bracelets",
    "buy online",
  ],
  openGraph: {
    title: "Shop Premium Products | Artefact",
    description:
      "Browse our curated collection of premium handcrafted products. Shop luxury wallets, handmade bags, designer caps, and artisan bracelets.",
    url: `${BASE_URL}/shop`,
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Artefact Shop - Premium Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop Premium Products | Artefact",
    description:
      "Browse our curated collection of premium handcrafted products.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: `${BASE_URL}/shop`,
  },
}

export default function ShopPage() {
  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: "Shop", url: "/shop" },
  ]

  return (
    <>
      <JsonLd data={generateItemListSchema(products, "All Products")} />
      <JsonLd data={generateBreadcrumbSchema(breadcrumbItems)} />
      <ShopPageClient />
    </>
  )
}
