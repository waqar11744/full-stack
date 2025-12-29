"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronRight, Heart, Trash2, ShoppingCart } from "lucide-react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { supabase } from "@/lib/supabase"
import type { Product } from "@/lib/products"
import { useWishlist } from "@/lib/hooks"
import { useCart } from "@/lib/hooks"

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

export default function WishlistPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlisted, setWishlisted] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { wishlist, toggleWishlist, isHydrated } = useWishlist()
  const { addItem } = useCart()

  // Fetch wishlisted products from Supabase
  useEffect(() => {
    const fetchWishlistedProducts = async () => {
      if (!isHydrated || wishlist.length === 0) {
        setWishlisted([])
        setLoading(false)
        return
      }

      setLoading(true)
      const { data, error } = await supabase
        .from("products")
        .select("*, categories(id, name, slug)")
        .in("id", wishlist)
        .eq("is_active", true)

      if (error) {
        console.error("Error fetching wishlisted products:", error)
        setWishlisted([])
      } else if (data) {
        setWishlisted(data.map((p: SupabaseProduct) => transformProduct(p)))
      }
      setLoading(false)
    }

    fetchWishlistedProducts()
  }, [wishlist, isHydrated])

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {}}
      />

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Breadcrumb */}
      <nav className="px-4 md:px-6 lg:px-8 py-4 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground font-medium">Wishlist</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">My Wishlist</h1>
        <p className="text-muted-foreground mb-8">
          {wishlisted.length} item{wishlisted.length !== 1 ? "s" : ""} saved
        </p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg border border-border overflow-hidden animate-pulse">
                <div className="h-56 bg-muted" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                  <div className="h-10 bg-muted rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : wishlisted.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">Start adding products to save them for later</p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlisted.map((product) => (
              <div key={product.id} className="bg-card border border-border rounded-lg overflow-hidden hover-lift">
                {/* Image */}
                <div className="relative h-56 bg-muted overflow-hidden group">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 p-2 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{product.name}</h3>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-foreground">PKR {product.price.toFixed(2)}</span>
                    <span className="text-xs font-semibold text-muted-foreground">★ {product.rating}</span>
                  </div>

                  <button
                    onClick={() => {
                      addItem(product, 1)
                      setCartOpen(true)
                    }}
                    className="w-full py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
