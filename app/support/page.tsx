import type { Metadata } from "next"
import { SupportPageClient } from "@/components/support-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Customer Support Center",
  description:
    "Get help from Artefact's 24/7 customer support team. Contact us via email, phone, or live chat for assistance with orders, products, shipping, and returns.",
  keywords: [
    "customer support",
    "help center",
    "contact support",
    "live chat",
    "phone support",
    "email support",
    "24/7 support",
  ],
  openGraph: {
    title: "Customer Support | Artefact",
    description:
      "Get help from Artefact's 24/7 customer support team. Contact us via email, phone, or live chat.",
    url: `${BASE_URL}/support`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Customer Support | Artefact",
    description: "Get help from Artefact's 24/7 customer support team.",
  },
  alternates: {
    canonical: `${BASE_URL}/support`,
  },
}

export default function SupportPage() {
  return <SupportPageClient />
}
