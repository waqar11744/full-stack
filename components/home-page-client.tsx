"use client"

import type React from "react"

import { useState, useCallback, useEffect } from "react"
import Link from "next/link"
import { ChevronRight, Star, Zap, Package, Sparkles, CheckCircle2 } from "lucide-react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { supabase } from "@/lib/supabase"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/hooks"
import { useCategoriesWithCounts } from "@/lib/queries"

interface SupabaseProduct {
  id: string
  name: string
  slug: string
  price: number
  sale_price: number | null
  description: string
  images: string[]
  category_id: string
  stock: number
  rating: number
  reviews_count: number
  badge: string | null
  is_active: boolean
  categories?: {
    id: string
    name: string
    slug: string
  }
}


function transformProduct(p: SupabaseProduct): Product {
  return {
    id: p.id,
    name: p.name,
    category: p.categories?.slug || "",
    price: p.price,
    image: p.images?.[0] || "/placeholder.svg",
    description: p.description || "",
    rating: p.rating || 0,
    reviews: p.reviews_count || 0,
    stock: p.stock || 0,
    badge: p.badge as "New" | "Sale" | "Limited" | undefined,
  }
}

export function HomePageClient() {
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const [subscribing, setSubscribing] = useState(false)
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [newProducts, setNewProducts] = useState<Product[]>([])
  const [productsLoading, setProductsLoading] = useState(true)
  const { addItem } = useCart()

  // Use cached categories with React Query (5 min cache)
  const { data: categories = [], isLoading: categoriesLoading } = useCategoriesWithCounts()

  // Fetch products from Supabase (categories are cached via React Query)
  useEffect(() => {
    const fetchProducts = async () => {
      setProductsLoading(true)

      // Fetch featured and new products in parallel
      const [featuredResult, newResult] = await Promise.all([
        supabase
          .from("products")
          .select("*, categories(id, name, slug)")
          .eq("is_active", true)
          .order("rating", { ascending: false })
          .limit(4),
        supabase
          .from("products")
          .select("*, categories(id, name, slug)")
          .eq("is_active", true)
          .eq("badge", "New")
          .order("created_at", { ascending: false })
          .limit(8),
      ])

      if (featuredResult.data) {
        setFeaturedProducts(featuredResult.data.map((p: SupabaseProduct) => transformProduct(p)))
      }
      if (newResult.data) {
        setNewProducts(newResult.data.map((p: SupabaseProduct) => transformProduct(p)))
      }

      setProductsLoading(false)
    }

    fetchProducts()
  }, [])

  const handleSearchSubmit = useCallback((query: string) => {
    console.log("Search:", query)
  }, [])

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address")
      return
    }

    setSubscribing(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubscribing(false)
    setSubscribed(true)
    setEmail("")

    setTimeout(() => setSubscribed(false), 5000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      <main>
        {/* Hero Section */}
        <section className="relative h-[380px] sm:h-[420px] md:h-[480px] lg:h-[520px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/20 to-background" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, rgba(69, 108, 135, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(156, 175, 136, 0.1) 0%, transparent 50%)",
            }}
          />

          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="text-xs font-semibold uppercase tracking-widest text-accent ">Welcome to Artefact</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight tracking-tight text-balance">
                Discover Luxury <br />
                <span className="text-accent">Curated for You</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance px-2">
                Explore our exclusive collection of premium products handpicked for quality, style, and sophistication.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-8 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors group"
                >
                  Shop Collection
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/shop?sort=newest"
                  className="inline-flex items-center justify-center px-8 py-3 bg-card border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  View New Arrivals
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-10 md:py-14 px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 max-w-[1600px] mx-auto">
          <div className="mb-6 md:mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">Featured</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">Bestsellers & Fan Favorites</h2>
            <p className="text-sm text-muted-foreground">Discover the products loved by our community</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group hover-lift">
                <div className="bg-card rounded-lg overflow-hidden border border-border">
                  <div className="relative h-40 sm:h-52 md:h-64 bg-muted overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {product.badge && (
                      <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                        {product.badge}
                      </div>
                    )}
                  </div>

                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold text-sm sm:text-base text-foreground group-hover:text-accent transition-colors mb-1 sm:mb-2 line-clamp-2">
                      {product.name}
                    </h3>

                    <div className="hidden sm:flex items-center gap-1 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 sm:w-4 sm:h-4 ${
                              i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base sm:text-lg font-bold text-foreground">PKR {product.price.toFixed(2)}</span>
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          addItem(product, 1)
                          setCartOpen(true)
                        }}
                        className="px-2 sm:px-3 py-1.5 sm:py-2 bg-accent text-accent-foreground text-xs sm:text-sm font-medium rounded hover:bg-accent/90 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-10 md:py-14 px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 bg-muted/30">
          <div className="max-w-[1600px] mx-auto">
            <div className="mb-6 md:mb-8 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Package className="w-4 h-4 text-accent" />
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">Explore</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">Shop by Category</h2>
              <p className="text-sm text-muted-foreground">Browse our curated collections</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.slug}`}
                  className="group bg-card border border-border rounded-lg p-4 md:p-5 hover:border-accent hover:bg-accent/5 transition-all text-center"
                >
                  <div className="mb-2 md:mb-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Package className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm md:text-base text-foreground group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {cat.product_count} {cat.product_count === 1 ? "Product" : "Products"}
                  </p>
                </Link>
              ))}
            </div>

            <div className="text-center mt-6">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-accent text-accent-foreground text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors group"
              >
                View All Products
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14 px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 max-w-[1600px] mx-auto">
          <div className="mb-6 md:mb-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">Just Arrived</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">New Arrivals</h2>
            <p className="text-sm text-muted-foreground">Fresh products just added to our collection</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {newProducts.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`} className="group hover-lift">
                <div className="bg-card rounded-lg overflow-hidden border border-border">
                  <div className="relative h-40 sm:h-48 md:h-56 bg-muted overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {product.badge && (
                      <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                        {product.badge}
                      </div>
                    )}
                  </div>

                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold text-sm sm:text-base text-foreground group-hover:text-accent transition-colors mb-1 sm:mb-2 line-clamp-2">
                      {product.name}
                    </h3>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base sm:text-lg font-bold text-foreground">PKR {product.price.toFixed(2)}</span>
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          addItem(product, 1)
                          setCartOpen(true)
                        }}
                        className="px-2 sm:px-3 py-1.5 sm:py-2 bg-accent text-accent-foreground text-xs sm:text-sm font-medium rounded hover:bg-accent/90 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center justify-center px-5 py-2.5 border-2 border-accent text-accent text-sm font-medium rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors group"
            >
              See All New Arrivals
              <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-10 md:py-12 px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 bg-accent text-accent-foreground">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Exclusive Offers Await</h2>
            <p className="text-sm md:text-base opacity-90">
              Subscribe to our newsletter and get early access to new collections, exclusive discounts, and special
              promotions.
            </p>
            {subscribed ? (
              <div className="flex items-center justify-center gap-2 text-accent-foreground bg-accent-foreground/10 rounded-lg p-4 max-w-md mx-auto">
                <CheckCircle2 className="w-5 h-5" />
                <p className="font-medium">Successfully subscribed! Check your email for confirmation.</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  disabled={subscribing}
                  className="flex-1 px-4 py-3 rounded-lg bg-accent-foreground text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-foreground/20 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className={`px-8 py-3 font-semibold rounded-lg transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${
                    email.trim()
                      ? "bg-foreground text-accent hover:bg-foreground/90 shadow-lg"
                      : "bg-foreground/50 text-accent/70 cursor-default"
                  }`}
                >
                  {subscribing ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-8 md:py-10 px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 bg-muted/30">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              <div className="text-center">
                <div className="text-lg md:text-2xl font-bold text-accent mb-1">100%</div>
                <p className="text-xs md:text-sm text-foreground font-medium">Authentic Products</p>
              </div>
              <div className="text-center">
                <div className="text-lg md:text-2xl font-bold text-accent mb-1">30-Day</div>
                <p className="text-xs md:text-sm text-foreground font-medium">Easy Returns</p>
              </div>
              <div className="text-center">
                <div className="text-lg md:text-2xl font-bold text-accent mb-1">24/7</div>
                <p className="text-xs md:text-sm text-foreground font-medium">Customer Support</p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  )
}
