"use client"

import type React from "react"

import { ChevronDown, X } from "lucide-react"
import { useState } from "react"
import { useCategories, useMaxPrice } from "@/lib/queries"

interface SidebarFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  ratingFilter: number | null
  onRatingChange: (rating: number | null) => void
  isOpen?: boolean
  onClose?: () => void
}

export function SidebarFilters({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  ratingFilter,
  onRatingChange,
  isOpen = true,
  onClose,
}: SidebarFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    price: true,
    rating: true,
  })

  // Use cached data from React Query
  const { data: categories = [] } = useCategories()
  const { data: maxPrice = 10000 } = useMaxPrice()

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const FilterSection = ({
    title,
    section,
    children,
  }: { title: string; section: string; children: React.ReactNode }) => (
    <div className="pb-4 border-b border-border">
      <button
        onClick={() => toggleSection(section)}
        className="w-full flex items-center justify-between font-semibold text-foreground hover:text-accent transition-colors group mb-3"
      >
        {title}
        <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections[section] ? "" : "-rotate-90"}`} />
      </button>
      {expandedSections[section] && <div>{children}</div>}
    </div>
  )

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && onClose && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative top-0 left-0 h-full w-64 xl:w-72 bg-card border-r lg:border-r-0 border-border z-50 lg:z-auto transition-transform duration-300 lg:translate-x-0 overflow-y-auto lg:bg-transparent ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 lg:p-0 space-y-4">
          {/* Header with close button */}
          <div className="flex items-center justify-between lg:hidden">
            <h2 className="font-bold text-foreground">Filters</h2>
            <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg" aria-label="Close filters">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Categories */}
          <FilterSection title="Categories" section="category">
            <div className="space-y-2">
              {/* All categories option */}
              <label className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value="all"
                  checked={selectedCategory === "all"}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="w-4 h-4 rounded border-border text-accent accent-accent cursor-pointer"
                />
                <span className="ml-3 text-sm text-foreground group-hover:text-accent transition-colors">
                  All Categories
                </span>
              </label>
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    value={cat.slug}
                    checked={selectedCategory === cat.slug}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="w-4 h-4 rounded border-border text-accent accent-accent cursor-pointer"
                  />
                  <span className="ml-3 text-sm text-foreground group-hover:text-accent transition-colors">
                    {cat.name}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Price Range */}
          <FilterSection title="Price Range" section="price">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-2">Min: PKR {priceRange[0]}</label>
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceRange[0]}
                  onChange={(e) => onPriceChange([Number(e.target.value), priceRange[1]])}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-2">Max: PKR {priceRange[1]}</label>
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
                  className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>

              <button
                onClick={() => onPriceChange([0, maxPrice])}
                className="w-full mt-2 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
              >
                Reset Price
              </button>
            </div>
          </FilterSection>

          {/* Rating */}
          <FilterSection title="Rating" section="rating">
            <div className="space-y-2">
              {[5, 4, 3].map((rating) => (
                <label key={rating} className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    checked={ratingFilter === rating}
                    onChange={() => onRatingChange(ratingFilter === rating ? null : rating)}
                    className="w-4 h-4 rounded-full border-border text-accent accent-accent cursor-pointer"
                  />
                  <span className="ml-3 text-sm text-foreground group-hover:text-accent transition-colors">
                    {rating}★ & up
                  </span>
                </label>
              ))}

              {ratingFilter && (
                <button
                  onClick={() => onRatingChange(null)}
                  className="w-full mt-2 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
                >
                  Clear Rating
                </button>
              )}
            </div>
          </FilterSection>

          {/* Active Filters */}
          {(selectedCategory !== "all" || ratingFilter) && (
            <button
              onClick={() => {
                onCategoryChange("all")
                onRatingChange(null)
                onPriceChange([0, maxPrice])
              }}
              className="w-full py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors text-sm"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </aside>
    </>
  )
}
