import type { Metadata } from "next"
import { ContactPageClient } from "@/components/contact-page-client"
import { JsonLd } from "@/components/json-ld"
import { generateLocalBusinessSchema } from "@/lib/schema"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Artefact. Contact our customer support team for questions about orders, products, shipping, or returns. We're here to help 24/7.",
  keywords: [
    "contact us",
    "customer support",
    "help",
    "phone number",
    "email",
    "store location",
    "business hours",
  ],
  openGraph: {
    title: "Contact Us | Artefact",
    description:
      "Get in touch with Artefact. Contact our customer support team for questions about orders, products, shipping, or returns.",
    url: `${BASE_URL}/contact-us`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact Us | Artefact",
    description: "Get in touch with Artefact. Contact our customer support team.",
  },
  alternates: {
    canonical: `${BASE_URL}/contact-us`,
  },
}

export default function ContactUsPage() {
  return (
    <>
      <JsonLd data={generateLocalBusinessSchema()} />
      <ContactPageClient />
    </>
  )
}
