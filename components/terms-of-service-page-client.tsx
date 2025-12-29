"use client"

import { Header } from "@/components/header"
import { useState } from "react"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"

export function TermsOfServicePageClient() {
  const [cartOpen, setCartOpen] = useState(false)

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
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">Last updated: December 1, 2025</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms of Service ("Terms") constitute a legally binding agreement between you ("User") and
                Artefact ("Company"). By accessing and using this website, you accept and agree to be bound by the terms
                and provision of this agreement. If you do not agree to abide by the above, please do not use this
                service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">2. User Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">As a user of Artefact, you agree to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Provide accurate and complete information when creating an account</li>
                <li>Maintain the confidentiality of your account credentials</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
                <li>Not engage in any illegal or unauthorized activity</li>
                <li>Not interfere with the operation of our services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Product Information and Pricing</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We strive to provide accurate product descriptions and pricing information. However, we do not warrant
                that product descriptions, pricing, or other content on our website is accurate, complete, or
                error-free. Artefact reserves the right to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Correct any errors or omissions</li>
                <li>Change or update information at any time without notice</li>
                <li>Modify or discontinue products</li>
                <li>Limit the quantities of any products or services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Payment and Transactions</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">When you make a purchase through Artefact:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>You represent that you are legally able to enter into binding contracts</li>
                <li>You authorize us to charge your provided payment method</li>
                <li>You agree to pay all applicable taxes and shipping fees</li>
                <li>Artefact is not responsible for payment processing errors</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                In no event shall Artefact, its directors, employees, partners, agents, suppliers, or affiliates be
                liable for any indirect, incidental, special, consequential, or punitive damages, including lost
                profits, arising out of or relating to your use of the website or services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-foreground font-medium">Artefact Legal Team</p>
                <p className="text-muted-foreground">Email: legal@artefact.com</p>
                <p className="text-muted-foreground">Address: 123 Luxury Lane, Commerce City, ST 12345</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
