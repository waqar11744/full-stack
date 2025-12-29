"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { ProductImageGallery } from "@/components/product-image-gallery"
import { ProductDetails } from "@/components/product-details"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"
import type { Product } from "@/lib/products"

interface ProductPageClientProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductPageClient({ product, relatedProducts }: ProductPageClientProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)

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
      <nav className="px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-4 border-b border-border">
        <div className="max-w-[1600px] mx-auto flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <Link href="/shop" className="text-muted-foreground hover:text-foreground transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-12">
        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 mb-20">
          {/* Image Gallery */}
          <ProductImageGallery image={product.image} name={product.name} />

          {/* Product Details */}
          <ProductDetails product={product} onAddToCart={() => setCartOpen(true)} />
        </div>

        {/* Reviews Section */}
        <section className="border-t border-b border-border py-12 mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Customer Reviews</h2>

          <div className="space-y-6">
            {[
              {
                name: "Sarah M.",
                rating: 5,
                date: "2 weeks ago",
                title: "Absolutely Love It!",
                comment: "Outstanding quality and exceptional customer service. Highly recommend!",
              },
              {
                name: "James T.",
                rating: 4,
                date: "1 month ago",
                title: "Great Product",
                comment: "Exactly as described. Fast shipping and well packaged.",
              },
              {
                name: "Emily R.",
                rating: 5,
                date: "1 month ago",
                title: "Perfect Purchase",
                comment: "This exceeded my expectations in every way. Will definitely order again.",
              },
            ].map((review, idx) => (
              <div key={idx} className="border-b border-border pb-6 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-lg ${i < review.rating ? "text-accent" : "text-border"}`}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-medium text-foreground mb-2">{review.title}</p>
                <p className="text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>

          <button className="mt-8 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors">
            View All Reviews
          </button>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-12">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Related Products</h2>
              <p className="text-muted-foreground">You may also like these products</p>
            </div>
            <ProductGrid products={relatedProducts} onAddToCart={() => setCartOpen(true)} />
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export function ProductNotFound() {
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {}}
      />
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-12 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-6">Sorry, we couldn't find the product you're looking for.</p>
        <Link href="/shop" className="text-accent font-semibold hover:underline">
          Return to Shop
        </Link>
      </div>
    </div>
  )
}
