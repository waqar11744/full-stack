import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, Product } from "./products"
import { supabase } from "./supabase"
import type { User as SupabaseUser } from "@supabase/supabase-js"

// ============ Auth Store ============
export interface User {
  id: string
  email: string
  name: string
  role?: string
}

interface AuthState {
  user: User | null
  isLoggedIn: boolean
  isHydrated: boolean
  isLoading: boolean
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  logout: () => Promise<void>
  setHydrated: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      isHydrated: false,
      isLoading: true,
      setUser: (user: User | null) => {
        set({ user, isLoggedIn: !!user, isLoading: false })
      },
      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },
      logout: async () => {
        await supabase.auth.signOut()
        set({ user: null, isLoggedIn: false })
        // Cart persists after logout for better user experience
      },
      setHydrated: () => set({ isHydrated: true }),
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated()
      },
    }
  )
)

// Helper function to convert Supabase user to our User type
export const mapSupabaseUser = (supabaseUser: SupabaseUser): User => ({
  id: supabaseUser.id,
  email: supabaseUser.email || "",
  name: supabaseUser.user_metadata?.name || supabaseUser.email?.split("@")[0] || "",
})

// ============ Cart Store ============
interface CartState {
  cart: CartItem[]
  isHydrated: boolean
  addItem: (product: Product, quantity?: number, selectedSize?: string, selectedColor?: string) => void
  removeItem: (productId: number, selectedSize?: string, selectedColor?: string) => void
  updateQuantity: (productId: number, quantity: number, selectedSize?: string, selectedColor?: string) => void
  clearCart: () => void
  getTotal: () => number
  getCount: () => number
  setHydrated: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      isHydrated: false,
      addItem: (product, quantity = 1, selectedSize, selectedColor) => {
        set((state) => {
          const existingItem = state.cart.find(
            (item) =>
              item.id === product.id &&
              item.selectedSize === selectedSize &&
              item.selectedColor === selectedColor
          )

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor
                  ? { ...item, cartQuantity: item.cartQuantity + quantity }
                  : item
              ),
            }
          }

          return {
            cart: [...state.cart, { ...product, cartQuantity: quantity, selectedSize, selectedColor }],
          }
        })
      },
      removeItem: (productId, selectedSize, selectedColor) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(
                item.id === productId &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor
              )
          ),
        }))
      },
      updateQuantity: (productId, quantity, selectedSize, selectedColor) => {
        if (quantity <= 0) {
          get().removeItem(productId, selectedSize, selectedColor)
          return
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
              ? { ...item, cartQuantity: quantity }
              : item
          ),
        }))
      },
      clearCart: () => set({ cart: [] }),
      getTotal: () => {
        const { cart } = get()
        return cart.reduce((total, item) => total + item.price * item.cartQuantity, 0)
      },
      getCount: () => {
        const { cart } = get()
        return cart.reduce((count, item) => count + item.cartQuantity, 0)
      },
      setHydrated: () => set({ isHydrated: true }),
    }),
    {
      name: "cart-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated()
      },
    }
  )
)

// ============ Wishlist Store ============
interface WishlistState {
  wishlist: (number | string)[]
  isHydrated: boolean
  toggleWishlist: (productId: number | string) => void
  isInWishlist: (productId: number | string) => boolean
  setHydrated: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlist: [],
      isHydrated: false,
      toggleWishlist: (productId) => {
        set((state) => {
          const index = state.wishlist.indexOf(productId)
          if (index > -1) {
            return { wishlist: state.wishlist.filter((id) => id !== productId) }
          }
          return { wishlist: [...state.wishlist, productId] }
        })
      },
      isInWishlist: (productId) => {
        return get().wishlist.includes(productId)
      },
      setHydrated: () => set({ isHydrated: true }),
    }),
    {
      name: "wishlist-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated()
      },
    }
  )
)
