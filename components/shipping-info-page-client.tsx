"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { useState } from "react"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { Truck, Package, Globe, Clock } from "lucide-react"

export function ShippingInfoPageClient() {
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
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Shipping Information</h1>
            <p className="text-muted-foreground leading-relaxed">
              Learn about our shipping options, delivery times, and costs.
            </p>
          </div>

          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Shipping Options</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
                  <Package className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Standard Shipping</h3>
                <p className="text-muted-foreground text-sm mb-4">Most economical option for regular deliveries</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Time:</span>
                    <span className="text-foreground font-medium">5-7 business days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost:</span>
                    <span className="text-foreground font-medium">$5.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Free shipping:</span>
                    <span className="text-accent font-medium">Orders over $75</span>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
                  <Truck className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Express Shipping</h3>
                <p className="text-muted-foreground text-sm mb-4">Faster delivery for time-sensitive orders</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Time:</span>
                    <span className="text-foreground font-medium">2-3 business days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost:</span>
                    <span className="text-foreground font-medium">$15.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cut-off time:</span>
                    <span className="text-foreground font-medium">2 PM EST</span>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Overnight Shipping</h3>
                <p className="text-muted-foreground text-sm mb-4">Next business day delivery guaranteed</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Time:</span>
                    <span className="text-foreground font-medium">1 business day</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost:</span>
                    <span className="text-foreground font-medium">$29.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cut-off time:</span>
                    <span className="text-foreground font-medium">12 PM EST</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-card border border-border rounded-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Globe className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">International Shipping</h2>
                  <p className="text-muted-foreground">We ship to over 100 countries worldwide</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Delivery Times by Region</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-foreground">Canada & Mexico</span>
                      <span className="text-muted-foreground">7-10 business days</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-foreground">Europe</span>
                      <span className="text-muted-foreground">10-14 business days</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-foreground">Asia & Australia</span>
                      <span className="text-muted-foreground">10-15 business days</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="text-foreground">South America</span>
                      <span className="text-muted-foreground">12-18 business days</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-foreground">Other Regions</span>
                      <span className="text-muted-foreground">15-21 business days</span>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
                  <h4 className="font-semibold text-foreground mb-2">Important Notes</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Shipping costs calculated at checkout based on destination and weight</li>
                    <li>• Customs duties and taxes are the responsibility of the recipient</li>
                    <li>• Tracking information provided for all international orders</li>
                    <li>• Some products may be restricted from international shipping</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-2">Have shipping questions?</h3>
            <p className="text-muted-foreground mb-6">Our support team is here to help</p>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
