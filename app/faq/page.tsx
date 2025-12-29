import type { Metadata } from "next"
import { FAQPageClient } from "@/components/faq-page-client"
import { JsonLd } from "@/components/json-ld"
import { generateFAQSchema } from "@/lib/schema"

const BASE_URL = "https://artefact.com"

const allFaqs = [
  { question: "What payment methods do you accept?", answer: "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are secured with 256-bit SSL encryption." },
  { question: "How do I track my order?", answer: "Once your order ships, you'll receive a tracking number via email. You can also track your order by logging into your account and viewing your order history." },
  { question: "Can I modify or cancel my order?", answer: "Orders can be modified or cancelled within 1 hour of placement. After this time, the order enters processing and cannot be changed." },
  { question: "How long does shipping take?", answer: "Standard shipping takes 5-7 business days. Express shipping (2-3 days) and overnight shipping options are available at checkout." },
  { question: "Do you ship internationally?", answer: "Yes, we ship to over 100 countries worldwide. International shipping costs are calculated at checkout based on your location and order weight." },
  { question: "What is your return policy?", answer: "We offer a 30-day return policy for most items. Products must be unused, in original packaging, and in resalable condition." },
  { question: "How do I initiate a return?", answer: "Log into your account, go to Order History, select the order, and click 'Request Return'. Print the prepaid return label and drop off at any authorized shipping location." },
  { question: "Are all products authentic?", answer: "Absolutely. We guarantee 100% authentic products from authorized distributors and brands. Every item is verified and comes with proper documentation." },
  { question: "Is my information secure?", answer: "Your security is our priority. We use industry-standard 256-bit SSL encryption, secure payment gateways, and never store your complete payment information. We're PCI DSS compliant." },
]

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ)",
  description:
    "Find answers to common questions about Artefact orders, shipping, returns, payments, and products. Get help with tracking orders, return policies, and more.",
  keywords: [
    "FAQ",
    "frequently asked questions",
    "help",
    "shipping questions",
    "return policy",
    "payment methods",
    "order tracking",
    "customer support",
  ],
  openGraph: {
    title: "FAQ | Artefact",
    description:
      "Find answers to common questions about orders, shipping, returns, and products at Artefact.",
    url: `${BASE_URL}/faq`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "FAQ | Artefact",
    description: "Find answers to common questions about orders, shipping, returns, and products.",
  },
  alternates: {
    canonical: `${BASE_URL}/faq`,
  },
}

export default function FAQPage() {
  return (
    <>
      <JsonLd data={generateFAQSchema(allFaqs)} />
      <FAQPageClient />
    </>
  )
}
