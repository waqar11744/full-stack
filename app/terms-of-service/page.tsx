import type { Metadata } from "next"
import { TermsOfServicePageClient } from "@/components/terms-of-service-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read Artefact's terms of service. Understand the terms and conditions that govern your use of our website and services.",
  keywords: [
    "terms of service",
    "terms and conditions",
    "legal",
    "user agreement",
    "website terms",
  ],
  openGraph: {
    title: "Terms of Service | Artefact",
    description:
      "Read Artefact's terms of service and conditions for using our website.",
    url: `${BASE_URL}/terms-of-service`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms of Service | Artefact",
    description: "Terms and conditions for using our website.",
  },
  alternates: {
    canonical: `${BASE_URL}/terms-of-service`,
  },
}

export default function TermsOfServicePage() {
  return <TermsOfServicePageClient />
}
