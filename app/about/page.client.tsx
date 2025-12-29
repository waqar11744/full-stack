"use client"

import { useState } from "react"
import { ArrowRight, Heart, Zap, Shield, Users } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"

export default function AboutPageClient() {
  const [cartOpen, setCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {}}
      />

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">
            Redefining Luxury & Quality
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            At Artefact, we believe that everyone deserves access to premium, thoughtfully curated products. Our mission
            is to bring exceptional quality, timeless design, and uncompromising service to customers worldwide.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-card border-y border-border">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2018, Artefact began with a simple vision: to create a marketplace where quality meets
                accessibility. We saw a gap in the market for a platform that truly understood the value of premium
                products and the importance of customer satisfaction.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                What started as a small collection of 50 carefully selected items has grown into a thriving community of
                over 100,000 satisfied customers worldwide, with a curated catalog of more than 500 premium products.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we remain committed to our founding principles: delivering exceptional products, outstanding
                service, and an unforgettable shopping experience to every customer.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-secondary/10 rounded-2xl h-96 flex items-center justify-center border border-accent/20">
              <div className="text-center">
                <div className="text-6xl font-bold text-accent mb-2">2018</div>
                <div className="text-foreground font-semibold">Artefact Founded</div>
                <div className="text-sm text-muted-foreground mt-2">Building luxury for everyone</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Quality */}
            <div className="p-8 bg-card border border-border rounded-xl hover-lift">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Shield className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Premium Quality</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We meticulously vet every product to ensure it meets our exacting standards for craftsmanship,
                    durability, and design excellence.
                  </p>
                </div>
              </div>
            </div>

            {/* Customer First */}
            <div className="p-8 bg-card border border-border rounded-xl hover-lift">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Heart className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Customer First</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your satisfaction is our top priority. From browsing to after-sales support, we're committed to
                    exceeding your expectations.
                  </p>
                </div>
              </div>
            </div>

            {/* Innovation */}
            <div className="p-8 bg-card border border-border rounded-xl hover-lift">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Innovation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We continuously improve our platform and expand our collection to bring you the latest trends and
                    timeless classics.
                  </p>
                </div>
              </div>
            </div>

            {/* Community */}
            <div className="p-8 bg-card border border-border rounded-xl hover-lift">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Community</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We're building a community of discerning customers who appreciate quality and share our passion for
                    excellence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* By The Numbers */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">By The Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">100K+</div>
              <div className="text-sm opacity-90">Satisfied Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Premium Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-sm opacity-90">Main Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sm opacity-90">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Team</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Our talented team of experts is passionate about bringing you the best shopping experience. From product
            curation to customer service, every team member is dedicated to excellence.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full mx-auto mb-4 flex items-center justify-center border border-accent/30">
                  <div className="text-3xl font-bold text-accent">{String.fromCharCode(64 + i)}</div>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">Team Member {i}</h3>
                <p className="text-sm text-muted-foreground mb-2">Senior Curator</p>
                <p className="text-sm text-muted-foreground">
                  Passionate about discovering and curating the finest products for our community.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-card border-y border-border">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-secondary/10 to-accent/10 rounded-2xl h-96 flex items-center justify-center border border-secondary/20">
              <div className="text-center">
                <div className="text-6xl mb-4">🌱</div>
                <div className="text-foreground font-semibold">Committed to Sustainability</div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Commitment to Sustainability</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We believe that luxury and sustainability go hand in hand. That's why we're committed to partnering with
                brands that share our values and implementing eco-friendly practices throughout our operations.
              </p>
              <ul className="space-y-3">
                {[
                  "Eco-friendly packaging for all deliveries",
                  "Partnership with sustainable brands",
                  "Carbon-neutral shipping options",
                  "Annual sustainability initiatives",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground">
                    <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Join Our Community</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Experience the Artefact difference. Discover curated premium products and join thousands of satisfied
            customers who've made the switch to quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Start Shopping <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-3 bg-card text-foreground font-semibold rounded-lg border border-border hover:bg-muted transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
