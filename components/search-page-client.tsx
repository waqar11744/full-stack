"use client"

import { useState, useMemo, Suspense } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"
import { products } from "@/lib/products"
import { useSearchParams } from "next/navigation"

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [searchQuery, setSearchQuery] = useState(query)
  const [cartOpen, setCartOpen] = useState(false)

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return products

    const lowerQuery = searchQuery.toLowerCase()
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
    )
  }, [searchQuery])

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {}}
      />

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      <nav className="px-4 md:px-6 lg:px-8 py-4 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground font-medium">Search Results</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Search Results</h1>
          {searchQuery && (
            <p className="text-muted-foreground">
              Found {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for{" "}
              <span className="font-semibold text-foreground">"{searchQuery}"</span>
            </p>
          )}
        </div>

        <ProductGrid products={searchResults} onAddToCart={() => setCartOpen(true)} />
      </main>

      <Footer />
    </div>
  )
}

export function SearchPageClient() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>}
    >
      <SearchContent />
    </Suspense>
  )
}
