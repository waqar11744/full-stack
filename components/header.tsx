"use client"

import { useState, useCallback, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, ShoppingCart, Heart, Menu, X, User, LogOut, Settings, ChevronDown, LayoutDashboard } from "lucide-react"
import { useCart, useAuth, useWishlist } from "@/lib/hooks"
import { products, categories } from "@/lib/products"

interface HeaderProps {
  onCartClick: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
  onSearchSubmit: (query: string) => void
}

export function Header({ onCartClick, searchQuery, onSearchChange, onSearchSubmit }: HeaderProps) {
  const router = useRouter()
  const { count } = useCart()
  const { wishlist } = useWishlist()
  const { user, isLoggedIn, logout } = useAuth()
  const wishlistCount = wishlist.length
  const [showSearch, setShowSearch] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch by only showing counts after mount
  useEffect(() => {
    setMounted(true)
  }, [])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchSuggestions, setSearchSuggestions] = useState<typeof products>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)

  const handleLogout = async () => {
    await logout()
    setShowProfileDropdown(false)
    router.push("/login")
  }

  const handleSearchChange = useCallback(
    (value: string) => {
      onSearchChange(value)

      if (value.trim()) {
        const suggestions = products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(value.toLowerCase()) ||
              p.category.toLowerCase().includes(value.toLowerCase()) ||
              p.description.toLowerCase().includes(value.toLowerCase()),
          )
          .slice(0, 5)
        setSearchSuggestions(suggestions)
        setShowSuggestions(true)
      } else {
        setShowSuggestions(false)
      }
    },
    [onSearchChange],
  )

  const handleSuggestionClick = (suggestion: (typeof products)[0]) => {
    onSearchChange(suggestion.name)
    setShowSuggestions(false)
    onSearchSubmit(suggestion.name)
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between h-20 px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 group">
          <div className="text-2xl font-bold text-foreground tracking-tight group-hover:text-accent transition-colors">
            Artefact
          </div>
        </Link>

        {/* Search Bar - Desktop */}
        <div className="flex-1 max-w-md mx-8 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onFocus={() => searchQuery && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />

            {/* Search Suggestions */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-10">
                {searchSuggestions.map((suggestion) => (
                  <button
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left px-4 py-2 hover:bg-accent hover:text-accent-foreground transition-colors border-b border-border last:border-0"
                  >
                    <div className="font-medium text-sm">{suggestion.name}</div>
                    <div className="text-xs text-muted-foreground">{suggestion.category}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-1">
          <Link
            href="/wishlist"
            className="relative p-2.5 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors group"
          >
            <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {mounted && wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            onClick={onCartClick}
            className="relative p-2.5 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors group"
          >
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {mounted && count > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              onBlur={() => setTimeout(() => setShowProfileDropdown(false), 200)}
              className="flex items-center gap-1 p-2.5 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <div className="w-5 h-5 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-bold">
                {isLoggedIn && user ? user.name.charAt(0).toUpperCase() : <User className="w-3 h-3" />}
              </div>
              <ChevronDown className={`w-3 h-3 transition-transform ${showProfileDropdown ? "rotate-180" : ""}`} />
            </button>

            {showProfileDropdown && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
                {isLoggedIn ? (
                  <>
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-sm font-medium text-foreground">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    {user?.role === "admin" && (
                      <Link
                        href="/dashboard"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setShowProfileDropdown(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </Link>
                    )}
                    <Link
                      href="/account"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      My Account
                    </Link>
                    <button
                      onMouseDown={(e) => {
                        e.preventDefault()
                        handleLogout()
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setShowProfileDropdown(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors border-t border-border"
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">
        <div className="flex items-center justify-between h-16 px-4">
          <Link href="/" className="flex-shrink-0">
            <div className="text-xl font-bold text-foreground tracking-tight">Artefact</div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/wishlist"
              className="relative p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <Heart className="w-5 h-5" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {mounted && count > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {showSearch && (
          <div className="px-4 pb-3 border-b border-border">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                autoFocus
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="px-4 py-3 border-b border-border space-y-1 max-h-[70vh] overflow-y-auto">
            <Link
              href="/shop"
              className="block px-3 py-2.5 font-medium text-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              All Products
            </Link>
            <div className="border-t border-border my-2" />
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                className="block px-3 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            <div className="border-t border-border my-2" />
            {isLoggedIn ? (
              <>
                {user?.role === "admin" && (
                  <Link
                    href="/dashboard"
                    className="block px-3 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                )}
                <Link
                  href="/account"
                  className="block px-3 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Account
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setMobileMenuOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 text-sm text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  className="flex-1 text-center px-3 py-2.5 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex-1 text-center px-3 py-2.5 text-sm border border-border font-medium rounded-lg hover:bg-muted transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>

      {/* Desktop Category Navigation */}
      <nav className="hidden lg:flex items-center gap-0.5 h-12 px-8 border-t border-border overflow-x-auto">
        {categories.slice(0, 6).map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?category=${cat.id}`}
            className="px-4 h-full flex items-center hover:bg-accent hover:text-accent-foreground text-sm font-medium text-muted-foreground transition-colors whitespace-nowrap"
          >
            {cat.name}
          </Link>
        ))}
      </nav>
    </header>
  )
}
