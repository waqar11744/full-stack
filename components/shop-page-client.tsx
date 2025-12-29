"use client"

import { useState, useMemo, useEffect } from "react"
import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Filter, ChevronRight, ChevronLeft } from "lucide-react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { SidebarFilters } from "@/components/sidebar-filters"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"
import { supabase } from "@/lib/supabase"
import type { Product } from "@/lib/products"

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

// Transform Supabase product to match the expected Product type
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

function ShopContent() {
  const searchParams = useSearchParams()
  const categoryFromUrl = searchParams.get("category")

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl || "all")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000])
  const [ratingFilter, setRatingFilter] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState("featured")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [maxPrice, setMaxPrice] = useState(10000)
  const productsPerPage = 12

  // Fetch products from Supabase with server-side pagination
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)

      const from = (currentPage - 1) * productsPerPage
      const to = from + productsPerPage - 1

      // Build query with filters
      let query = supabase
        .from("products")
        .select("*, categories(id, name, slug)", { count: "exact" })
        .eq("is_active", true)

      // Apply category filter server-side
      if (selectedCategory !== "all") {
        query = query.eq("categories.slug", selectedCategory)
      }

      // Apply sorting
      switch (sortBy) {
        case "price-low":
          query = query.order("price", { ascending: true })
          break
        case "price-high":
          query = query.order("price", { ascending: false })
          break
        case "rating":
          query = query.order("rating", { ascending: false })
          break
        case "newest":
          query = query.order("created_at", { ascending: false })
          break
        default:
          query = query.order("created_at", { ascending: false })
      }

      // Apply pagination
      query = query.range(from, to)

      const { data, error, count } = await query

      if (error) {
        console.error("Error fetching products:", error)
      } else if (data) {
        const transformedProducts = data.map((p: SupabaseProduct) => transformProduct(p))
        setProducts(transformedProducts)
        setTotalCount(count || 0)
      }
      setLoading(false)
    }

    fetchProducts()
  }, [currentPage, selectedCategory, sortBy])

  // Fetch max price once on mount for price filter
  useEffect(() => {
    const fetchMaxPrice = async () => {
      const { data } = await supabase
        .from("products")
        .select("price")
        .eq("is_active", true)
        .order("price", { ascending: false })
        .limit(1)
        .single()

      if (data) {
        setMaxPrice(data.price)
        setPriceRange([0, data.price])
      }
    }
    fetchMaxPrice()
  }, [])

  useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl)
    }
  }, [categoryFromUrl])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, sortBy])

  // Client-side filtering for price and rating (server handles category and sorting)
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesRating = !ratingFilter || product.rating >= ratingFilter
      const matchesSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesPrice && matchesRating && matchesSearch
    })
  }, [products, priceRange, ratingFilter, searchQuery])

  // Pagination calculations - use server count for total, filtered for display
  const totalPages = Math.ceil(totalCount / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage

  const goToPage = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {}}
      />

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      <nav className="px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-4 border-b border-border">
        <div className="max-w-[1600px] mx-auto flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground font-medium">Shop</span>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 py-8 md:py-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <div className="lg:w-64 xl:w-72 flex-shrink-0">
            <SidebarFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              ratingFilter={ratingFilter}
              onRatingChange={setRatingFilter}
              isOpen={filtersOpen}
              onClose={() => setFiltersOpen(false)}
            />
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Shop</h1>
                {loading ? (
                  <div className="h-5 w-40 bg-muted rounded animate-pulse" />
                ) : totalCount > 0 ? (
                  <p className="text-muted-foreground">
                    Showing {startIndex + 1}-{Math.min(startIndex + productsPerPage, totalCount)} of {totalCount} products
                  </p>
                ) : (
                  <p className="text-muted-foreground">No products found</p>
                )}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex-1 sm:flex-none justify-center"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-border rounded-lg bg-card text-foreground hover:border-accent transition-colors cursor-pointer flex-1 sm:flex-none"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            <ProductGrid products={filteredProducts} isLoading={loading} onAddToCart={() => setCartOpen(true)} />

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-end gap-2 mt-8">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-1">
                  {/* First page */}
                  {currentPage > 3 && (
                    <>
                      <button
                        onClick={() => goToPage(1)}
                        className="w-10 h-10 rounded-lg hover:bg-muted transition-colors text-sm font-medium"
                      >
                        1
                      </button>
                      {currentPage > 4 && <span className="px-2 text-muted-foreground">...</span>}
                    </>
                  )}

                  {/* Page numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((page) => {
                      if (totalPages <= 7) return true
                      if (page === 1 || page === totalPages) return false
                      return Math.abs(page - currentPage) <= 2
                    })
                    .map((page) => (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`w-10 h-10 rounded-lg transition-colors text-sm font-medium ${
                          currentPage === page
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                  {/* Last page */}
                  {currentPage < totalPages - 2 && (
                    <>
                      {currentPage < totalPages - 3 && <span className="px-2 text-muted-foreground">...</span>}
                      <button
                        onClick={() => goToPage(totalPages)}
                        className="w-10 h-10 rounded-lg hover:bg-muted transition-colors text-sm font-medium"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-border rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export function ShopPageClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  )
}
