"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronRight, User, MapPin, ShoppingBag, LogOut, LogIn, Clock, CheckCircle, Truck, XCircle } from "lucide-react"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"
import { Footer } from "@/components/footer"
import { useAuth } from "@/lib/hooks"
import { supabase } from "@/lib/supabase"

interface OrderItem {
  id: string
  product_name: string
  quantity: number
  product_price: number
}

interface Order {
  id: string
  order_number: string
  total: number
  status: string
  payment_status: string
  payment_method: string
  created_at: string
  order_items: OrderItem[]
}

export default function AccountPage() {
  const router = useRouter()
  const { user, isLoggedIn, isHydrated, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [cartOpen, setCartOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("profile")
  const [orders, setOrders] = useState<Order[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  // Fetch user's orders
  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.id) return

      const { data } = await supabase
        .from("orders")
        .select(`
          id,
          order_number,
          total,
          status,
          payment_status,
          payment_method,
          created_at,
          order_items(id, product_name, quantity, product_price)
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })

      if (data) {
        setOrders(data as Order[])
      }
      setOrdersLoading(false)
    }

    if (isHydrated && isLoggedIn && user) {
      fetchOrders()
    }
  }, [isHydrated, isLoggedIn, user])

  // Redirect to login if not authenticated
  useEffect(() => {
    if (isHydrated && !isLoggedIn) {
      router.push("/login")
    }
  }, [isHydrated, isLoggedIn, router])

  const handleLogout = async () => {
    await logout()
    router.push("/login")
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

      {/* Breadcrumb */}
      <nav className="px-4 md:px-6 lg:px-8 py-4 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground font-medium">My Account</span>
        </div>
      </nav>

      {!isHydrated || !isLoggedIn ? (
        <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <LogIn className="w-8 h-8 text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Please Sign In</h1>
          <p className="text-muted-foreground mb-6">You need to be logged in to view your account</p>
          <Link
            href="/login"
            className="inline-block px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Sign In
          </Link>
        </main>
      ) : (
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="md:col-span-1">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              {/* User Info */}
              <div className="px-4 py-4 border-b border-border bg-muted/50">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xl font-bold mb-2">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <p className="font-semibold text-foreground">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "addresses", label: "Addresses", icon: MapPin },
                { id: "orders", label: "Order History", icon: ShoppingBag },
              ].map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 border-b border-border last:border-0 transition-colors ${
                      activeTab === tab.id ? "bg-accent text-accent-foreground" : "hover:bg-muted text-foreground"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                )
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 border-t border-border text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {activeTab === "profile" && (
              <div className="bg-card border border-border rounded-lg p-6 space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                    <input
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="w-full px-4 py-3 border border-border rounded-lg bg-muted text-foreground cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Display Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name || ""}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                  <button className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">Saved Addresses</h2>
                  <button className="px-4 py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors">
                    Add Address
                  </button>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Home Address</h3>
                      <p className="text-muted-foreground text-sm">
                        123 Main Street
                        <br />
                        New York, NY 10001
                        <br />
                        United States
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
                      Default
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <button className="text-sm font-semibold text-accent hover:underline">Edit</button>
                    <button className="text-sm font-semibold text-destructive hover:underline">Delete</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Order History</h2>

                {ordersLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-card border border-border rounded-lg p-12 text-center">
                    <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No orders yet</h3>
                    <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
                    <Link
                      href="/shop"
                      className="inline-block px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const getStatusColor = (status: string) => {
                        switch (status) {
                          case "delivered": return "text-green-500 bg-green-500/10"
                          case "shipped": return "text-blue-500 bg-blue-500/10"
                          case "confirmed": return "text-emerald-500 bg-emerald-500/10"
                          case "processing": return "text-yellow-500 bg-yellow-500/10"
                          case "pending": return "text-orange-500 bg-orange-500/10"
                          case "cancelled": return "text-red-500 bg-red-500/10"
                          default: return "text-gray-500 bg-gray-500/10"
                        }
                      }
                      const getStatusIcon = (status: string) => {
                        switch (status) {
                          case "delivered": return <CheckCircle className="w-4 h-4" />
                          case "shipped": return <Truck className="w-4 h-4" />
                          case "confirmed": return <CheckCircle className="w-4 h-4" />
                          case "cancelled": return <XCircle className="w-4 h-4" />
                          default: return <Clock className="w-4 h-4" />
                        }
                      }
                      const getPaymentMethodColor = (method: string) => {
                        return method === "stripe"
                          ? "text-purple-500 bg-purple-500/10"
                          : "text-green-500 bg-green-500/10"
                      }
                      const getPaymentMethodLabel = (method: string) => {
                        return method === "stripe" ? "Stripe" : "COD"
                      }
                      return (
                        <div
                          key={order.id}
                          className="bg-card border border-border rounded-lg p-6"
                        >
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="font-semibold text-foreground">{order.order_number}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.created_at).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-foreground text-lg">PKR {Number(order.total).toFixed(2)}</p>
                              <div className="flex items-center gap-2 justify-end mt-1">
                                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full capitalize ${getStatusColor(order.status)}`}>
                                  {getStatusIcon(order.status)}
                                  {order.status}
                                </span>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPaymentMethodColor(order.payment_method)}`}>
                                  {getPaymentMethodLabel(order.payment_method)}
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* Order Items Preview */}
                          {order.order_items && order.order_items.length > 0 && (
                            <div className="pt-4 border-t border-border">
                              <p className="text-sm text-muted-foreground mb-2">
                                {order.order_items.length} item(s)
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {order.order_items.slice(0, 3).map((item) => (
                                  <span
                                    key={item.id}
                                    className="text-xs bg-muted px-2 py-1 rounded"
                                  >
                                    {item.product_name} x{item.quantity}
                                  </span>
                                ))}
                                {order.order_items.length > 3 && (
                                  <span className="text-xs text-muted-foreground">
                                    +{order.order_items.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      )}

      <Footer />
    </div>
  )
}
