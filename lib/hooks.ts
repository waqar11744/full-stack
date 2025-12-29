"use client"

import { useEffect } from "react"
import { useAuthStore, useCartStore, useWishlistStore, mapSupabaseUser } from "./store"
import { supabase } from "./supabase"

// Re-export stores as hooks for backward compatibility
// These hooks can be used directly or via the store

export function useCart() {
  const cart = useCartStore((state) => state.cart)
  const isHydrated = useCartStore((state) => state.isHydrated)
  const addItem = useCartStore((state) => state.addItem)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const clearCart = useCartStore((state) => state.clearCart)
  const getTotal = useCartStore((state) => state.getTotal)
  const getCount = useCartStore((state) => state.getCount)

  return {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    total: getTotal(),
    count: getCount(),
    isHydrated,
  }
}

export function useWishlist() {
  const wishlist = useWishlistStore((state) => state.wishlist)
  const isHydrated = useWishlistStore((state) => state.isHydrated)
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)
  const isInWishlist = useWishlistStore((state) => state.isInWishlist)

  return {
    wishlist,
    toggleWishlist,
    isInWishlist,
    isHydrated,
  }
}

export function useAuth() {
  const user = useAuthStore((state) => state.user)
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
  const isHydrated = useAuthStore((state) => state.isHydrated)
  const isLoading = useAuthStore((state) => state.isLoading)
  const setUser = useAuthStore((state) => state.setUser)
  const setLoading = useAuthStore((state) => state.setLoading)
  const logout = useAuthStore((state) => state.logout)

  return {
    user,
    isLoggedIn,
    isLoading,
    logout,
    isHydrated,
    setUser,
    setLoading,
  }
}

// Helper function to get user with role from database
async function getUserWithRole(supabaseUser: { id: string; email?: string; user_metadata?: { name?: string } }) {
  // First, get the base user data
  const baseUser = mapSupabaseUser(supabaseUser as any)

  // Then fetch role from users table
  const { data: userData } = await supabase
    .from("users")
    .select("role, full_name")
    .eq("id", supabaseUser.id)
    .single()

  return {
    ...baseUser,
    name: userData?.full_name || baseUser.name,
    role: userData?.role || "user",
  }
}

// Hook to initialize auth state listener
export function useAuthListener() {
  const setUser = useAuthStore((state) => state.setUser)
  const setLoading = useAuthStore((state) => state.setLoading)

  useEffect(() => {
    // Check current session
    const checkSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()

        // Handle invalid refresh token error
        if (error?.message?.includes("Refresh Token")) {
          console.warn("Invalid refresh token, signing out...")
          await supabase.auth.signOut()
          setUser(null)
          return
        }

        if (session?.user) {
          const userWithRole = await getUserWithRole(session.user)
          setUser(userWithRole)
        } else {
          setUser(null)
        }
      } catch (err) {
        console.error("Session check error:", err)
        setUser(null)
      }
    }

    checkSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        // Handle token errors
        if (event === "TOKEN_REFRESHED" && !session) {
          setUser(null)
          return
        }

        if (session?.user) {
          try {
            const userWithRole = await getUserWithRole(session.user)
            setUser(userWithRole)
          } catch (err) {
            console.error("Error getting user role:", err)
            setUser(mapSupabaseUser(session.user))
          }
        } else {
          setUser(null)
        }
      }
    )

    return () => {
      subscription.unsubscribe()
    }
  }, [setUser, setLoading])
}

// Supabase auth functions
export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export async function signUpWithEmail(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
      },
    },
  })
  return { data, error }
}

export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/account`,
    },
  })
  return { data, error }
}

export async function resetPassword(email: string) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  return { data, error }
}

export async function updatePassword(newPassword: string) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  })
  return { data, error }
}
