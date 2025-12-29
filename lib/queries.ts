import { useQuery, useQueryClient } from "@tanstack/react-query"
import { supabase } from "@/lib/supabase"

// ============================================
// TYPES
// ============================================
export interface Category {
  id: string
  name: string
  slug: string
  image?: string
  sort_order?: number
  product_count?: number
}

// ============================================
// CACHE TIMES (in milliseconds)
// ============================================
const CACHE_TIMES = {
  categories: 30 * 60 * 1000,      // 30 minutes - rarely changes
  categoriesWithCounts: 15 * 60 * 1000, // 15 minutes - counts may change
  maxPrice: 30 * 60 * 1000,        // 30 minutes - rarely changes
}

// ============================================
// QUERY KEYS
// ============================================
export const queryKeys = {
  categories: ["categories"] as const,
  categoriesWithCounts: ["categories", "with-counts"] as const,
  maxPrice: ["products", "max-price"] as const,
}

// ============================================
// CATEGORIES
// ============================================

// Fetch all categories (cached for 10 minutes)
export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name, slug, image")
        .order("sort_order")

      if (error) throw error
      return data as Category[]
    },
    staleTime: CACHE_TIMES.categories,
  })
}

// Fetch categories with product counts (used on home page)
export function useCategoriesWithCounts() {
  return useQuery({
    queryKey: queryKeys.categoriesWithCounts,
    queryFn: async () => {
      // Fetch categories and product counts in parallel
      const [categoriesResult, productCountsResult] = await Promise.all([
        supabase.from("categories").select("id, name, slug").order("sort_order"),
        supabase.from("products").select("category_id").eq("is_active", true),
      ])

      if (categoriesResult.error) throw categoriesResult.error
      if (productCountsResult.error) throw productCountsResult.error

      // Count products per category
      const countMap: Record<string, number> = {}
      productCountsResult.data?.forEach((p) => {
        countMap[p.category_id] = (countMap[p.category_id] || 0) + 1
      })

      // Combine categories with counts
      const categoriesWithCounts = categoriesResult.data?.map((cat) => ({
        ...cat,
        product_count: countMap[cat.id] || 0,
      })) as Category[]

      return categoriesWithCounts
    },
    staleTime: CACHE_TIMES.categoriesWithCounts,
  })
}

// ============================================
// PRODUCTS
// ============================================

// Fetch max price (for price filter range)
export function useMaxPrice() {
  return useQuery({
    queryKey: queryKeys.maxPrice,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("price")
        .eq("is_active", true)
        .order("price", { ascending: false })
        .limit(1)
        .single()

      if (error) throw error
      return data?.price || 10000
    },
    staleTime: CACHE_TIMES.maxPrice,
  })
}

// ============================================
// CACHE INVALIDATION HELPERS
// ============================================

export function useInvalidateCategories() {
  const queryClient = useQueryClient()

  return () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.categories })
    queryClient.invalidateQueries({ queryKey: queryKeys.categoriesWithCounts })
  }
}

export function useInvalidateProducts() {
  const queryClient = useQueryClient()

  return () => {
    queryClient.invalidateQueries({ queryKey: ["products"] })
  }
}
