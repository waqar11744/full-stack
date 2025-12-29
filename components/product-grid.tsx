"use client"

import type React from "react"

import Link from "next/link"
import { Star, ShoppingCart } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/hooks"

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  onAddToCart?: (product: Product) => void
}

export function ProductGrid({ products, isLoading = false, onAddToCart }: ProductGridProps) {
  const { addItem } = useCart()

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault()
    addItem(product, 1)
    onAddToCart?.(product)
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="h-40 sm:h-48 md:h-56 bg-muted animate-pulse" />
            <div className="p-3 sm:p-4 space-y-2.5">
              <div className="h-4 bg-muted rounded animate-pulse w-4/5" />
              <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
              <div className="flex justify-between items-center pt-1">
                <div className="h-5 bg-muted rounded animate-pulse w-16" />
                <div className="h-8 w-8 bg-muted rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-16 px-4">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <ShoppingCart className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">No products found</h3>
        <p className="text-sm text-muted-foreground text-center max-w-xs">Try adjusting your filters or search query to find what you're looking for</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
      {products.map((product) => (
        <Link key={product.id} href={`/product/${product.id}`} className="group hover-lift">
          <div className="bg-card rounded-lg overflow-hidden border border-border h-full flex flex-col">
            {/* Image Container */}
            <div className="relative h-40 sm:h-48 md:h-56 bg-muted overflow-hidden flex-shrink-0">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Badge */}
              {product.badge && (
                <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {product.badge}
                </div>
              )}

              {/* Stock Indicator */}
              {product.stock <= 5 && product.stock > 0 && (
                <div className="absolute bottom-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">
                  Only {product.stock} left
                </div>
              )}

              {product.stock === 0 && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white font-bold">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-sm sm:text-base text-foreground group-hover:text-accent transition-colors mb-1 sm:mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="hidden sm:flex items-center gap-1 mb-2 sm:mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                          i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
                </div>

                {/* Description preview */}
                <p className="hidden md:block text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-border gap-2">
                <span className="font-bold text-sm sm:text-base md:text-lg text-foreground">PKR {product.price.toFixed(2)}</span>
                <button
                  onClick={(e) => handleAddToCart(e, product)}
                  disabled={product.stock === 0}
                  className="p-1.5 sm:p-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Add to cart"
                >
                  <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
