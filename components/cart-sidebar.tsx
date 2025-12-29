"use client"

import { useEffect } from "react"
import Link from "next/link"
import { X, Plus, Minus, LogIn, ShoppingBag, Truck } from "lucide-react"
import { useCart, useAuth } from "@/lib/hooks"
import type { CartItem } from "@/lib/products"

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, removeItem, updateQuantity, total } = useCart()
  const { isLoggedIn } = useAuth()

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  const tax = total * 0.08
  const shipping = total > 100 ? 0 : 10
  const subtotal = total
  const itemCount = cart.reduce((sum, item) => sum + item.cartQuantity, 0)
  const freeShippingThreshold = 100
  const progressToFreeShipping = Math.min((total / freeShippingThreshold) * 100, 100)

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={onClose} aria-hidden="true" />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[380px] bg-background border-l border-border z-50 transition-transform duration-300 flex flex-col shadow-xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2 className="text-base font-semibold text-foreground">Cart</h2>
            {itemCount > 0 && (
              <span className="bg-accent text-accent-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-muted rounded-md transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {cart.length > 0 && total < freeShippingThreshold && (
          <div className="px-4 py-2.5 bg-accent/5 border-b border-border">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5">
              <Truck className="w-3.5 h-3.5" />
              <span>Add <strong className="text-foreground">PKR {(freeShippingThreshold - total).toFixed(2)}</strong> for free shipping</span>
            </div>
            <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-300"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>
        )}

        {cart.length > 0 && total >= freeShippingThreshold && (
          <div className="px-4 py-2 bg-green-500/10 border-b border-border">
            <div className="flex items-center gap-2 text-xs text-green-600">
              <Truck className="w-3.5 h-3.5" />
              <span className="font-medium">You qualify for free shipping!</span>
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground text-sm">Your cart is empty</p>
                <p className="text-xs text-muted-foreground mt-0.5">Add items to get started</p>
              </div>
              <Link
                href="/shop"
                onClick={onClose}
                className="mt-2 text-sm text-accent hover:underline font-medium"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <CartItemRow
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  item={item}
                  onUpdateQuantity={(qty) => updateQuantity(item.id as number, qty, item.selectedSize, item.selectedColor)}
                  onRemove={() => removeItem(item.id as number, item.selectedSize, item.selectedColor)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-border p-4 space-y-3 bg-card/30">
            {/* Totals */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>PKR {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>{shipping === 0 ? "FREE" : `PKR ${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax (est.)</span>
                <span>PKR {tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-foreground pt-2 border-t border-border">
                <span>Total</span>
                <span>PKR {(subtotal + tax + shipping).toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              {isLoggedIn ? (
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="block w-full bg-accent text-accent-foreground font-semibold py-2.5 rounded-md hover:bg-accent/90 transition-colors text-center text-sm"
                >
                  Checkout
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full bg-accent text-accent-foreground font-semibold py-2.5 rounded-md hover:bg-accent/90 transition-colors text-sm"
                >
                  <LogIn className="w-4 h-4" />
                  Login to Checkout
                </Link>
              )}
              <button
                onClick={onClose}
                className="block w-full text-muted-foreground hover:text-foreground font-medium py-2 transition-colors text-sm"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

interface CartItemRowProps {
  item: CartItem
  onUpdateQuantity: (quantity: number) => void
  onRemove: () => void
}

function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  return (
    <div className="flex gap-3 p-2 rounded-lg bg-card/50 border border-border/50">
      {/* Image */}
      <Link href={`/product/${item.id}`} className="w-16 h-16 shrink-0 bg-muted rounded-md overflow-hidden">
        <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/product/${item.id}`} className="font-medium text-foreground text-sm leading-tight line-clamp-2 hover:text-accent transition-colors">
            {item.name}
          </Link>
          <button
            onClick={onRemove}
            className="p-1 hover:bg-destructive/10 hover:text-destructive rounded transition-colors shrink-0"
            aria-label="Remove"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {(item.selectedColor || item.selectedSize) && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {[item.selectedColor, item.selectedSize].filter(Boolean).join(" / ")}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-1.5">
          {/* Quantity Controls */}
          <div className="flex items-center border border-border rounded-md">
            <button
              onClick={() => onUpdateQuantity(Math.max(1, item.cartQuantity - 1))}
              className="p-1 hover:bg-muted transition-colors"
              aria-label="Decrease"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-6 text-center text-xs font-medium">{item.cartQuantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.cartQuantity + 1)}
              className="p-1 hover:bg-muted transition-colors"
              aria-label="Increase"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <p className="text-sm font-semibold text-foreground">PKR {(item.price * item.cartQuantity).toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}

