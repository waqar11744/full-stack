"use client"

import { useState } from "react"
import { Star, Heart, Share2, Check, AlertCircle } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/hooks"
import { useWishlist } from "@/lib/hooks"

interface ProductDetailsProps {
  product: Product
  onAddToCart?: () => void
}

export function ProductDetails({ product, onAddToCart }: ProductDetailsProps) {
  const { addItem } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0])
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product.colors?.[0]?.name)
  const [showAddedNotification, setShowAddedNotification] = useState(false)

  const isWishlisted = isInWishlist(product.id)

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor)
    setShowAddedNotification(true)
    setTimeout(() => setShowAddedNotification(false), 2000)
    onAddToCart?.()
  }

  const handleWishlist = () => {
    toggleWishlist(product.id)
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Title and Rating */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">{product.name}</h1>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-0.5 sm:gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-border"}`}
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-medium text-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          </div>

          {/* Price Badge */}
          <div className="sm:text-right">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-accent">PKR {product.price.toFixed(2)}</div>
          </div>
        </div>

        {/* Stock Status */}
        <div className="flex items-center gap-2">
          {product.stock > 5 ? (
            <>
              <Check className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-green-600">In Stock</span>
            </>
          ) : product.stock > 0 ? (
            <>
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-medium text-amber-600">Only {product.stock} left in stock</span>
            </>
          ) : (
            <>
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-red-600">Out of Stock</span>
            </>
          )}
        </div>
      </div>

      {/* Description */}
      <div>
        <p className="text-base sm:text-lg text-foreground leading-relaxed mb-4">{product.description}</p>
      </div>

      {/* Specifications */}
      {product.specifications && (
        <div className="border-t border-b border-border py-4 sm:py-5">
          <h3 className="font-semibold text-foreground mb-3">Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="text-muted-foreground capitalize">{key}:</span>
                <span className="font-medium text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Colors */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2 sm:mb-3">
            Color: <span className="text-accent">{selectedColor}</span>
          </label>
          <div className="flex gap-2 sm:gap-3 flex-wrap">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg border-2 transition-all hover:scale-110 ${
                  selectedColor === color.name ? "border-accent scale-110" : "border-border"
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
                aria-label={`Select ${color.name}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2 sm:mb-3">
            Size: <span className="text-accent">{selectedSize}</span>
          </label>
          <div className="flex gap-2 sm:gap-3 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border-2 transition-all text-sm sm:text-base font-medium ${
                  selectedSize === size
                    ? "bg-accent text-accent-foreground border-accent"
                    : "border-border hover:border-accent"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <label className="block text-sm font-semibold text-foreground mb-2 sm:mb-3">Quantity</label>
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <div className="flex items-center border border-border rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-muted transition-colors text-lg"
            >
              −
            </button>
            <span className="px-4 sm:px-6 py-1.5 sm:py-2 font-semibold text-foreground">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-muted transition-colors text-lg">
              +
            </button>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground">
            {product.stock > 0 ? `(${product.stock} available)` : "Out of stock"}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2 sm:space-y-3">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full py-3 sm:py-4 bg-accent text-accent-foreground font-bold text-base sm:text-lg rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>

        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={handleWishlist}
            className="flex-1 py-2.5 sm:py-3 border-2 border-border rounded-lg text-sm sm:text-base font-semibold hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-1.5 sm:gap-2"
          >
            <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isWishlisted ? "fill-current" : ""}`} />
            <span className="hidden xs:inline">{isWishlisted ? "Wishlisted" : "Wishlist"}</span>
            <span className="xs:hidden">{isWishlisted ? "♥" : "♡"}</span>
          </button>

          <button className="flex-1 py-2.5 sm:py-3 border-2 border-border rounded-lg text-sm sm:text-base font-semibold hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-1.5 sm:gap-2">
            <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden xs:inline">Share</span>
          </button>
        </div>
      </div>

      {/* Notification */}
      {showAddedNotification && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 bg-green-500 text-white px-4 sm:px-6 py-3 rounded-lg shadow-lg flex items-center justify-center sm:justify-start gap-2 animate-slide-up z-40">
          <Check className="w-5 h-5" />
          Added to cart!
        </div>
      )}

      {/* Trust Indicators */}
      <div className="border-t border-border pt-4 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="text-center">
          <div className="font-bold text-xs sm:text-sm md:text-base text-foreground mb-0.5 sm:mb-1">Free Shipping</div>
          <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">On orders over $100</p>
        </div>
        <div className="text-center">
          <div className="font-bold text-xs sm:text-sm md:text-base text-foreground mb-0.5 sm:mb-1">30-Day Returns</div>
          <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">Hassle-free guarantee</p>
        </div>
        <div className="text-center">
          <div className="font-bold text-xs sm:text-sm md:text-base text-foreground mb-0.5 sm:mb-1">Authentic</div>
          <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">100% genuine products</p>
        </div>
      </div>
    </div>
  )
}
