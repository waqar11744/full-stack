"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingBag,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Bell,
} from "lucide-react"
import { useAuth } from "@/lib/hooks"

const sidebarItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/dashboard/products", icon: Package },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
  { name: "Users", href: "/dashboard/users", icon: Users },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isLoggedIn, isHydrated, logout } = useAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isAdmin = user?.role === "admin"

  useEffect(() => {
    if (isHydrated) {
      if (!isLoggedIn) {
        router.push("/login")
      } else if (!isAdmin) {
        router.push("/")
      }
    }
  }, [isHydrated, isLoggedIn, isAdmin, router])

  const handleLogout = async () => {
    await logout()
    router.push("/login")
  }

  if (!isHydrated || !isLoggedIn || !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-40 ${
          sidebarCollapsed ? "w-[70px]" : "w-60"
        }`}
      >
        {/* Logo */}
        <div className={`h-14 flex items-center border-b border-border ${sidebarCollapsed ? "justify-center px-2" : "justify-between px-4"}`}>
          {!sidebarCollapsed && (
            <Link href="/" className="text-lg font-bold text-foreground">
              Artefact
            </Link>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 hover:bg-muted rounded-md transition-colors text-muted-foreground hover:text-foreground"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* User Info - Compact */}
        <div className={`py-3 border-b border-border ${sidebarCollapsed ? "px-2" : "px-3"}`}>
          <div className={`flex items-center gap-2.5 ${sidebarCollapsed ? "justify-center" : ""}`}>
            <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className={`flex-1 py-2 overflow-y-auto ${sidebarCollapsed ? "px-2" : "px-2"}`}>
          <div className="space-y-0.5">
            {sidebarItems.map((item) => {
              if (item.href === "/dashboard/users" && !isAdmin) return null

              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md transition-all text-sm ${
                    isActive
                      ? "bg-accent text-accent-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  } ${sidebarCollapsed ? "justify-center px-2" : ""}`}
                  title={sidebarCollapsed ? item.name : undefined}
                >
                  <item.icon className={`flex-shrink-0 ${sidebarCollapsed ? "w-5 h-5" : "w-4 h-4"}`} />
                  {!sidebarCollapsed && <span>{item.name}</span>}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Bottom Actions */}
        <div className={`py-2 border-t border-border ${sidebarCollapsed ? "px-2" : "px-2"}`}>
          <Link
            href="/"
            className={`flex items-center gap-2.5 px-2.5 py-2 w-full text-muted-foreground hover:bg-muted hover:text-foreground rounded-md transition-colors text-sm ${
              sidebarCollapsed ? "justify-center px-2" : ""
            }`}
            title={sidebarCollapsed ? "Back to Store" : undefined}
          >
            <ExternalLink className={`flex-shrink-0 ${sidebarCollapsed ? "w-5 h-5" : "w-4 h-4"}`} />
            {!sidebarCollapsed && <span>Back to Store</span>}
          </Link>
          <button
            onClick={handleLogout}
            className={`flex items-center gap-2.5 px-2.5 py-2 w-full text-red-500 hover:bg-red-500/10 rounded-md transition-colors text-sm ${
              sidebarCollapsed ? "justify-center px-2" : ""
            }`}
            title={sidebarCollapsed ? "Logout" : undefined}
          >
            <LogOut className={`flex-shrink-0 ${sidebarCollapsed ? "w-5 h-5" : "w-4 h-4"}`} />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-card border-b border-border flex items-center justify-between px-4 z-40">
        <Link href="/" className="text-lg font-bold text-foreground">
          Artefact
        </Link>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-muted rounded-md transition-colors text-muted-foreground">
            <Bell className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-muted rounded-md transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="lg:hidden fixed left-0 top-0 h-screen w-72 bg-card border-r border-border z-50 shadow-xl">
            {/* Logo */}
            <div className="h-14 flex items-center justify-between px-4 border-b border-border">
              <Link href="/" className="text-lg font-bold text-foreground">
                Artefact
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 hover:bg-muted rounded-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Info */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground truncate">{user?.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                </div>
              </div>
              {isAdmin && (
                <span className="inline-block mt-2 px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded">
                  Admin
                </span>
              )}
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 overflow-y-auto">
              <div className="space-y-0.5">
                {sidebarItems.map((item) => {
                  if (item.href === "/dashboard/users" && !isAdmin) return null

                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                        isActive
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </div>
            </nav>

            {/* Bottom Actions */}
            <div className="p-3 border-t border-border space-y-0.5">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 w-full text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors"
              >
                <ExternalLink className="w-5 h-5 flex-shrink-0" />
                <span>Back to Store</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-3 py-2.5 w-full text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5 flex-shrink-0" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </>
      )}

      {/* Top Header Bar - Desktop */}
      <header
        className={`hidden lg:flex fixed top-0 right-0 h-14 bg-card border-b border-border items-center justify-between px-6 z-30 transition-all duration-300 ${
          sidebarCollapsed ? "left-[70px]" : "left-60"
        }`}
      >
        <div className="flex items-center gap-2">
          <h1 className="text-sm font-medium text-foreground capitalize">
            {pathname === "/dashboard" ? "Overview" : pathname.split("/").pop()?.replace("-", " ")}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-muted rounded-md transition-colors text-muted-foreground hover:text-foreground relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`min-h-screen transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-[70px]" : "lg:pl-60"
        } pt-14`}
      >
        <div className="p-3 md:p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
