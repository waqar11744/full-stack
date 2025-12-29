"use client"

import { Header } from "@/components/header"
import { useState } from "react"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"

export function PrivacyPolicyPageClient() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: December 1, 2025</p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                Artefact ("we", "our", or "us") operates the Artefact website and mobile application. This page informs
                you of our policies regarding the collection, use, and disclosure of personal data when you use our
                services and the choices you have associated with that data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Information Collection and Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Personal Data</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    While using our services, we may collect personally identifiable information that can be used to
                    contact or identify you ("Personal Data"). This may include, but is not limited to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-3 ml-2">
                    <li>Email address</li>
                    <li>First name and last name</li>
                    <li>Phone number</li>
                    <li>Address, State, Province, ZIP/Postal code, City</li>
                    <li>Cookies and Usage Data</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Usage Data</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may also collect information on how the services are accessed and used ("Usage Data"). This may
                    include information such as your computer's Internet Protocol address (e.g. IP address), browser
                    type, browser version, the pages you visit, the time and date of your visit, and other diagnostic
                    data.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Use of Data</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Artefact uses the collected data for various purposes:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>To provide and maintain our services</li>
                <li>To process your transactions and send related information</li>
                <li>To send you promotional communications with your prior consent</li>
                <li>To monitor and analyze trends, usage, and activities for our services</li>
                <li>To detect, prevent and address fraud and other illegal activities</li>
                <li>For any other purpose with your consent</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Security of Data</h2>
              <p className="text-muted-foreground leading-relaxed">
                The security of your data is important to us, but remember that no method of transmission over the
                Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable
                means to protect your Personal Data, we cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-card border border-border rounded-lg p-6 mt-4">
                <p className="text-foreground font-medium">Artefact Customer Support</p>
                <p className="text-muted-foreground">Email: privacy@artefact.com</p>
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
