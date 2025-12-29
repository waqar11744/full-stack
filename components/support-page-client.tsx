"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { useState } from "react"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { Mail, Phone, MessageCircle, Clock } from "lucide-react"

export function SupportPageClient() {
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
            <Link
              href="/"
              className="text-accent hover:text-accent/80 transition-colors text-sm font-medium mb-4 inline-block"
            >
              ← Back Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Customer Support</h1>
            <p className="text-muted-foreground leading-relaxed">
              We're here to help you with any questions or concerns. Our dedicated support team is available 24/7.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Email Support</h3>
                  <p className="text-muted-foreground text-sm mb-3">Get detailed help via email</p>
                  <a href="mailto:support@artefact.com" className="text-accent hover:text-accent/80 font-medium">
                    support@artefact.com
                  </a>
                  <p className="text-xs text-muted-foreground mt-2">Response within 2-4 hours</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Phone Support</h3>
                  <p className="text-muted-foreground text-sm mb-3">Speak with our team directly</p>
                  <a href="tel:+18005551234" className="text-accent hover:text-accent/80 font-medium">
                    1-800-555-1234
                  </a>
                  <p className="text-xs text-muted-foreground mt-2">Available 24/7</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Live Chat</h3>
                  <p className="text-muted-foreground text-sm mb-3">Instant messaging with our team</p>
                  <button className="text-accent hover:text-accent/80 font-medium">Start Chat</button>
                  <p className="text-xs text-muted-foreground mt-2">Typical wait time: 2 minutes</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Business Hours</h3>
                  <p className="text-muted-foreground text-sm mb-3">We're always here for you</p>
                  <p className="text-foreground font-medium">24/7 Availability</p>
                  <p className="text-xs text-muted-foreground mt-2">All days of the week</p>
                </div>
              </div>
            </div>
          </div>

          <section className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Popular Support Topics</h2>
            <div className="grid gap-4">
              <Link
                href="/faq"
                className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors group"
              >
                <h3 className="font-semibold text-foreground group-hover:text-accent mb-2">Track Your Order</h3>
                <p className="text-sm text-muted-foreground">Get real-time updates on your order status</p>
              </Link>

              <Link
                href="/returns"
                className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors group"
              >
                <h3 className="font-semibold text-foreground group-hover:text-accent mb-2">Returns & Refunds</h3>
                <p className="text-sm text-muted-foreground">Learn about our return and refund policy</p>
              </Link>

              <Link
                href="/shipping-info"
                className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors group"
              >
                <h3 className="font-semibold text-foreground group-hover:text-accent mb-2">Shipping Information</h3>
                <p className="text-sm text-muted-foreground">Find out about delivery times and shipping costs</p>
              </Link>

              <Link
                href="/faq"
                className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors group"
              >
                <h3 className="font-semibold text-foreground group-hover:text-accent mb-2">Payment Methods</h3>
                <p className="text-sm text-muted-foreground">Learn about accepted payment options</p>
              </Link>
            </div>
          </section>

          <section className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  placeholder="How can we help you?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground"
                  placeholder="Please describe your question or concern..."
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
