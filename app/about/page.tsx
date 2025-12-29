import type { Metadata } from "next"
import AboutPageClient from "./page.client.tsx"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "About Us - Our Story & Values",
  description:
    "Learn about Artefact, our mission to bring premium handcrafted products and exceptional service to customers worldwide. Founded in 2018, we serve 100,000+ satisfied customers.",
  keywords: [
    "about us",
    "our story",
    "company values",
    "premium products",
    "quality craftsmanship",
    "customer service",
  ],
  openGraph: {
    title: "About Artefact | Our Story & Values",
    description:
      "Learn about Artefact, our mission to bring premium products and exceptional service to customers worldwide.",
    url: `${BASE_URL}/about`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About Artefact | Our Story & Values",
    description: "Learn about our mission to bring premium products and exceptional service.",
  },
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
}

export default function AboutPage() {
  return <AboutPageClient />
}
