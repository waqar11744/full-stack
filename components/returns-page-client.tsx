"use client"

import { Header } from "@/components/header"
import { useState } from "react"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { CheckCircle2, Clock, RotateCcw } from "lucide-react"

export function ReturnsPageClient() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Returns & Refunds</h1>
            <p className="text-muted-foreground">Your satisfaction is our priority. We offer hassle-free returns.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6 text-accent" />
                <h3 className="font-semibold text-foreground">30-Day Window</h3>
              </div>
              <p className="text-sm text-muted-foreground">Return items within 30 days of purchase</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <RotateCcw className="w-6 h-6 text-accent" />
                <h3 className="font-semibold text-foreground">Free Shipping</h3>
              </div>
              <p className="text-sm text-muted-foreground">We cover return shipping on most items</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-6 h-6 text-accent" />
                <h3 className="font-semibold text-foreground">Full Refund</h3>
              </div>
              <p className="text-sm text-muted-foreground">Get your full purchase price back</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Return Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To be eligible for a return, your item must be in original, unused condition with all original packaging
                and tags intact. Returns are accepted within 30 days of purchase.
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-6 my-6">
                <h4 className="font-semibold text-foreground mb-3">Items NOT eligible for return:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                  <li>Used or worn items</li>
                  <li>Items without original packaging or tags</li>
                  <li>Items damaged by customer misuse</li>
                  <li>Clearance or final sale items</li>
                  <li>Personalized or custom items</li>
                  <li>Items returned after 30 days</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">How to Return an Item</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Start Your Return</h3>
                    <p className="text-muted-foreground">
                      Log into your account and navigate to your order history. Select the item you wish to return and
                      click "Request Return".
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Pack Your Item</h3>
                    <p className="text-muted-foreground">
                      Securely pack the item in its original packaging. Include all tags and original materials. Print
                      the pre-paid shipping label.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Ship It Back</h3>
                    <p className="text-muted-foreground">
                      Drop off your package at any shipping location using the provided label. You can track your return
                      online.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-semibold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Receive Your Refund</h3>
                    <p className="text-muted-foreground">
                      Once we receive and inspect your item, we'll process your refund within 5-7 business days. The
                      refund will go to your original payment method.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Questions About Returns?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Our customer support team is here to help:</p>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-foreground font-medium">Artefact Customer Support</p>
                <p className="text-muted-foreground">Email: support@artefact.com</p>
                <p className="text-muted-foreground">Phone: 1-800-ARTEFACT</p>
                <p className="text-muted-foreground">Hours: Monday-Friday, 9AM-6PM EST</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
