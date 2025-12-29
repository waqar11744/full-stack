import type { Metadata } from "next"
import { PrivacyPolicyPageClient } from "@/components/privacy-policy-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read Artefact's privacy policy. Learn how we collect, use, and protect your personal information. Your privacy and security are our top priorities.",
  keywords: [
    "privacy policy",
    "data protection",
    "personal information",
    "cookies",
    "GDPR",
    "privacy rights",
  ],
  openGraph: {
    title: "Privacy Policy | Artefact",
    description:
      "Read Artefact's privacy policy. Learn how we collect, use, and protect your personal information.",
    url: `${BASE_URL}/privacy-policy`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Artefact",
    description: "Learn how we protect your personal information.",
  },
  alternates: {
    canonical: `${BASE_URL}/privacy-policy`,
  },
}

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyPageClient />
}
