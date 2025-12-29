"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { useState } from "react"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { ChevronDown } from "lucide-react"

export function FAQPageClient() {
  const [cartOpen, setCartOpen] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      category: "Orders & Payment",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are secured with 256-bit SSL encryption.",
        },
        {
          question: "How do I track my order?",
          answer:
            "Once your order ships, you'll receive a tracking number via email. You can also track your order by logging into your account and viewing your order history. For immediate assistance, contact our support team.",
        },
        {
          question: "Can I modify or cancel my order?",
          answer:
            "Orders can be modified or cancelled within 1 hour of placement. After this time, the order enters processing and cannot be changed. Please contact us immediately if you need to make changes.",
        },
        {
          question: "Do you offer gift wrapping?",
          answer:
            "Yes! We offer premium gift wrapping services for $5.99 per item. You can add this option during checkout and include a personalized message.",
        },
      ],
    },
    {
      category: "Shipping & Delivery",
      questions: [
        {
          question: "How long does shipping take?",
          answer:
            "Standard shipping takes 5-7 business days. Express shipping (2-3 days) and overnight shipping options are available at checkout. International orders typically arrive within 7-14 business days.",
        },
        {
          question: "Do you ship internationally?",
          answer:
            "Yes, we ship to over 100 countries worldwide. International shipping costs are calculated at checkout based on your location and order weight. Note that customs fees may apply.",
        },
        {
          question: "What if my package is damaged or lost?",
          answer:
            "All shipments are fully insured. If your package arrives damaged, please contact us within 48 hours with photos. For lost packages, contact us after the estimated delivery date and we'll file a claim immediately.",
        },
        {
          question: "Do you offer free shipping?",
          answer:
            "Yes! We offer free standard shipping on all orders over $75 within the United States. Express shipping is available for an additional fee.",
        },
      ],
    },
    {
      category: "Returns & Exchanges",
      questions: [
        {
          question: "What is your return policy?",
          answer:
            "We offer a 30-day return policy for most items. Products must be unused, in original packaging, and in resalable condition. Some exclusions apply for hygiene and personalized items.",
        },
        {
          question: "How do I initiate a return?",
          answer:
            "Log into your account, go to Order History, select the order, and click 'Request Return'. Print the prepaid return label and drop off at any authorized shipping location. Refunds are processed within 5-7 business days of receiving your return.",
        },
        {
          question: "Can I exchange an item?",
          answer:
            "Yes! We offer exchanges for different sizes, colors, or products. The process is the same as a return, but select 'Exchange' instead. We'll ship your new item as soon as we receive the original.",
        },
        {
          question: "Who pays for return shipping?",
          answer:
            "Returns due to defects or errors on our part include free return shipping. For standard returns, a $6.99 return shipping fee will be deducted from your refund. Premium members enjoy free returns.",
        },
      ],
    },
    {
      category: "Products & Quality",
      questions: [
        {
          question: "Are all products authentic?",
          answer:
            "Absolutely. We guarantee 100% authentic products from authorized distributors and brands. Every item is verified and comes with proper documentation. We stand behind the authenticity of everything we sell.",
        },
        {
          question: "Do you offer warranties?",
          answer:
            "All products come with manufacturer warranties. Additionally, we offer optional extended warranty protection plans at checkout for handmade bags and high-value items.",
        },
        {
          question: "How do I know my size?",
          answer:
            "Each product page includes detailed size charts and measurements. We also provide fit guides and customer reviews mentioning sizing. If you're between sizes, our customer service team can provide personalized recommendations.",
        },
        {
          question: "Can I see products in person?",
          answer:
            "While we're primarily online, we have a showroom at our headquarters (123 Luxury Lane, Commerce City) open Monday-Friday 9AM-5PM. Contact us to schedule a visit.",
        },
      ],
    },
    {
      category: "Account & Security",
      questions: [
        {
          question: "How do I create an account?",
          answer:
            "Click 'Sign Up' in the top right corner, enter your email and create a password. You can also sign up during checkout. Benefits include order tracking, saved addresses, and exclusive member discounts.",
        },
        {
          question: "Is my information secure?",
          answer:
            "Your security is our priority. We use industry-standard 256-bit SSL encryption, secure payment gateways, and never store your complete payment information. We're PCI DSS compliant.",
        },
        {
          question: "How do I reset my password?",
          answer:
            "Click 'Forgot Password' on the login page, enter your email, and we'll send you a secure reset link. The link expires after 24 hours for security purposes.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery=""
        onSearchChange={() => {}}
        onSearchSubmit={() => {}}
      />
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      <main className="py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Find answers to common questions about orders, shipping, returns, and more.
            </p>
          </div>

          <div className="mb-12">
            <input
              type="text"
              placeholder="Search for answers..."
              className="w-full px-6 py-4 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
            />
          </div>

          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <section key={categoryIndex}>
                <h2 className="text-2xl font-bold text-foreground mb-6">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((faq, questionIndex) => {
                    const globalIndex = categoryIndex * 100 + questionIndex
                    const isOpen = openIndex === globalIndex

                    return (
                      <div key={questionIndex} className="bg-card border border-border rounded-lg overflow-hidden">
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                        >
                          <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-accent transition-transform flex-shrink-0 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-16 bg-accent/10 border border-accent/20 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">Our support team is here to help you 24/7</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/support"
                className="inline-flex items-center justify-center px-6 py-3 bg-card border border-border text-foreground font-semibold rounded-lg hover:bg-muted transition-colors"
              >
                Visit Support Center
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
