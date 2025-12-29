import type { Metadata } from "next"
import { ReturnsPageClient } from "@/components/returns-page-client"

const BASE_URL = "https://artefact.com"

export const metadata: Metadata = {
  title: "Returns & Refund Policy",
  description:
    "Learn about Artefact's 30-day return policy. Easy returns, hassle-free refunds, and free return shipping on defective items. See how to initiate a return or exchange.",
  keywords: [
    "return policy",
    "refund policy",
    "returns",
    "exchanges",
    "money back",
    "30 day returns",
    "free returns",
  ],
  openGraph: {
    title: "Returns & Refund Policy | Artefact",
    description:
      "Learn about Artefact's 30-day return policy. Easy returns and hassle-free refunds.",
    url: `${BASE_URL}/returns`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Returns & Refund Policy | Artefact",
    description: "Learn about our 30-day return policy and hassle-free refunds.",
  },
  alternates: {
    canonical: `${BASE_URL}/returns`,
  },
}

export default function ReturnsPage() {
  return <ReturnsPageClient />
}
