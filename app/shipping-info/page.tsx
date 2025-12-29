import type { Metadata } from "next"
import { ShippingInfoPageClient } from "@/components/shipping-info-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Shipping Information",
  description:
    "Learn about Artefact shipping options, delivery times, and costs. Free shipping on orders over $75. Standard, express, and overnight shipping available. International shipping to 100+ countries.",
  keywords: [
    "shipping info",
    "delivery times",
    "shipping costs",
    "free shipping",
    "international shipping",
    "express shipping",
    "order tracking",
  ],
  openGraph: {
    title: "Shipping Information | Artefact",
    description:
      "Learn about Artefact shipping options, delivery times, and costs. Free shipping on orders over $75.",
    url: `${BASE_URL}/shipping-info`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Shipping Information | Artefact",
    description: "Learn about shipping options, delivery times, and costs.",
  },
  alternates: {
    canonical: `${BASE_URL}/shipping-info`,
  },
}

export default function ShippingInfoPage() {
  return <ShippingInfoPageClient />
}
