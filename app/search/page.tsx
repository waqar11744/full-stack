import type { Metadata } from "next"
import { SearchPageClient } from "@/components/search-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Search Products",
  description:
    "Search for premium products at Artefact. Find luxury wallets, handmade bags, designer caps, artisan bracelets, and more.",
  keywords: [
    "search",
    "find products",
    "product search",
    "shop",
  ],
  openGraph: {
    title: "Search Products | Artefact",
    description:
      "Search for premium products at Artefact. Find luxury wallets, handmade bags, and more.",
    url: `${BASE_URL}/search`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Search Products | Artefact",
    description: "Search for premium products at Artefact.",
  },
  alternates: {
    canonical: `${BASE_URL}/search`,
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function SearchPage() {
  return <SearchPageClient />
}
