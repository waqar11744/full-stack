"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ShoppingBag,
  Heart,
  Package,
  ArrowRight,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  TrendingUp,
  DollarSign,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"
import { useAuth, useWishlist } from "@/lib/hooks"
import { supabase } from "@/lib/supabase"
import { products as allProducts } from "@/lib/products"

interface Order {
  id: string
  order_number: string
  total: number
  status: string
  created_at: string
  order_items: { product_name: string; quantity: number }[]
}

interface DashboardStats {
  totalOrders: number
  totalRevenue: number
  totalUsers: number
  pendingOrders: number
}

interface ChartData {
  name: string
  revenue: number
  orders: number
}

const ORDERS_PER_PAGE = 5

export default function DashboardPage() {
  const { user } = useAuth()
  const { wishlist } = useWishlist()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    pendingOrders: 0,
  })

  // Pagination state for orders
  const [currentPage, setCurrentPage] = useState(1)
  const [totalOrdersCount, setTotalOrdersCount] = useState(0)
  const [ordersLoading, setOrdersLoading] = useState(false)

  const isAdmin = user?.role === "admin"
  const totalPages = Math.ceil(totalOrdersCount / ORDERS_PER_PAGE)

  // Generate last 7 days chart data from orders
  const generateChartData = (allOrders: { total: number; created_at: string }[]) => {
    const last7Days: ChartData[] = []
    const today = new Date()

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toLocaleDateString("en-US", { weekday: "short" })
      const dayStart = new Date(date.setHours(0, 0, 0, 0))
      const dayEnd = new Date(date.setHours(23, 59, 59, 999))

      const dayOrders = allOrders.filter(order => {
        const orderDate = new Date(order.created_at)
        return orderDate >= dayStart && orderDate <= dayEnd
      })

      last7Days.push({
        name: dateStr,
        revenue: dayOrders.reduce((sum, o) => sum + Number(o.total), 0),
        orders: dayOrders.length,
      })
    }

    return last7Days
  }

  // Fetch orders with pagination
  const fetchOrders = async () => {
    if (!user) return

    setOrdersLoading(true)

    const from = (currentPage - 1) * ORDERS_PER_PAGE
    const to = from + ORDERS_PER_PAGE - 1

    if (isAdmin) {
      // Get total count
      const { count } = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true })

      setTotalOrdersCount(count || 0)

      // Fetch paginated orders
      const { data } = await supabase
        .from("orders")
        .select("id, order_number, total, status, created_at, order_items(product_name, quantity)")
        .order("created_at", { ascending: false })
        .range(from, to)

      if (data) {
        setOrders(data as Order[])
      }
    } else {
      // Regular user - fetch their orders with pagination
      const { count } = await supabase
        .from("orders")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)

      setTotalOrdersCount(count || 0)

      const { data } = await supabase
        .from("orders")
        .select("id, order_number, total, status, created_at, order_items(product_name, quantity)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .range(from, to)

      if (data) {
        setOrders(data as Order[])
      }
    }

    setOrdersLoading(false)
  }

  useEffect(() => {
    const fetchInitialData = async () => {
      if (!user) return

      // Run all queries in parallel for faster loading - OPTIMIZED
      if (isAdmin) {
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()

        const [ordersCount, usersCount, revenueData, pendingCount, chartOrders] = await Promise.all([
          // Count queries - lightweight
          supabase.from("orders").select("id", { count: "exact", head: true }),
          supabase.from("users").select("id", { count: "exact", head: true }),
          // Revenue - only fetch total column, not all columns
          supabase.from("orders").select("total"),
          supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "processing"),
          // Chart data - only last 7 days with minimal fields
          supabase
            .from("orders")
            .select("total, created_at")
            .gte("created_at", sevenDaysAgo),
        ])

        // Generate chart data
        if (chartOrders.data) {
          setChartData(generateChartData(chartOrders.data))
        }

        setStats({
          totalOrders: ordersCount.count || 0,
          totalUsers: usersCount.count || 0,
          totalRevenue: revenueData.data?.reduce((sum, o) => sum + Number(o.total), 0) || 0,
          pendingOrders: pendingCount.count || 0,
        })
      }

      setLoading(false)
    }

    fetchInitialData()
  }, [user, isAdmin])

  // Fetch orders when page changes
  useEffect(() => {
    fetchOrders()
  }, [user, isAdmin, currentPage])

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "shipped":
        return <Truck className="w-4 h-4 text-blue-500" />
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500/10 text-green-500"
      case "shipped":
        return "bg-blue-500/10 text-blue-500"
      case "processing":
        return "bg-yellow-500/10 text-yellow-500"
      case "cancelled":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const wishlistProducts = allProducts.filter((p) => wishlist.includes(p.id))

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-foreground">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {isAdmin ? "Here's your admin dashboard overview." : "Here's an overview of your account activity."}
        </p>
      </div>

      {/* Admin Stats */}
      {isAdmin && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-card border border-border rounded-lg p-3 md:p-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-foreground mt-2 md:mt-3">{stats.totalOrders}</p>
            <p className="text-xs md:text-sm text-muted-foreground">Total Orders</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-3 md:p-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-foreground mt-2 md:mt-3">PKR {stats.totalRevenue.toFixed(2)}</p>
            <p className="text-xs md:text-sm text-muted-foreground">Total Revenue</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-3 md:p-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 md:w-5 md:h-5 text-purple-500" />
              </div>
            </div>
            <p className="text-xl md:text-2xl font-bold text-foreground mt-2 md:mt-3">{stats.totalUsers}</p>
            <p className="text-xs md:text-sm text-muted-foreground">Total Users</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-3 md:p-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
              </div>
            </div>
            <p className="text-xl md:text-2xl font-bold text-foreground mt-2 md:mt-3">{stats.pendingOrders}</p>
            <p className="text-xs md:text-sm text-muted-foreground">Pending Orders</p>
          </div>
        </div>
      )}

      {/* Revenue Chart - Admin Only */}
      {isAdmin && chartData.length > 0 && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
          {/* Revenue Area Chart */}
          <div className="bg-card border border-border rounded-lg p-4 md:p-5">
            <h3 className="text-sm md:text-base font-semibold text-foreground mb-3 md:mb-4">Revenue (Last 7 Days)</h3>
            <div className="h-48 md:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis
                    dataKey="name"
                    stroke="#9ca3af"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#9ca3af"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `PKR ${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                    formatter={(value: number) => [`PKR ${value.toFixed(2)}`, "Revenue"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Orders Bar Chart */}
          <div className="bg-card border border-border rounded-lg p-4 md:p-5">
            <h3 className="text-sm md:text-base font-semibold text-foreground mb-3 md:mb-4">Orders (Last 7 Days)</h3>
            <div className="h-48 md:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis
                    dataKey="name"
                    stroke="#9ca3af"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#9ca3af"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                    formatter={(value: number) => [value, "Orders"]}
                  />
                  <Bar
                    dataKey="orders"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* User Quick Stats */}
      {!isAdmin && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-card border border-border rounded-lg p-3 md:p-4">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-accent" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-foreground">{orders.length}</p>
            <p className="text-xs md:text-sm text-muted-foreground">My Orders</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-3 md:p-4">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-red-500/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
              <Heart className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-foreground">{wishlist.length}</p>
            <p className="text-xs md:text-sm text-muted-foreground">Wishlist Items</p>
          </div>

          <Link
            href="/shop"
            className="bg-card border border-border rounded-lg p-3 md:p-4 hover:border-accent transition-colors"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 bg-green-500/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
              <Package className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
            </div>
            <p className="text-xs md:text-sm font-medium text-foreground">Shop Now</p>
            <p className="text-xs text-muted-foreground hidden md:block">Browse products</p>
          </Link>

          <Link
            href="/dashboard/settings"
            className="bg-card border border-border rounded-lg p-3 md:p-4 hover:border-accent transition-colors"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-2 md:mb-3">
              <Users className="w-4 h-4 md:w-5 md:h-5 text-purple-500" />
            </div>
            <p className="text-xs md:text-sm font-medium text-foreground">My Profile</p>
            <p className="text-xs text-muted-foreground hidden md:block">Edit details</p>
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Recent Orders */}
        <div className="bg-card border border-border rounded-lg">
          <div className="px-4 md:px-5 py-3 md:py-4 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="text-sm md:text-base font-semibold text-foreground">All Orders</h2>
              {totalOrdersCount > 0 && (
                <p className="text-[10px] md:text-xs text-muted-foreground">{totalOrdersCount} total</p>
              )}
            </div>
            <Link
              href="/dashboard/orders"
              className="text-accent text-xs md:text-sm font-medium flex items-center gap-1 hover:underline"
            >
              Full View <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </Link>
          </div>

          {loading || ordersLoading ? (
            <div className="p-6 md:p-8 text-center">
              <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-xs text-muted-foreground mt-2">Loading orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-6 md:p-8 text-center">
              <ShoppingBag className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">No orders yet</p>
              <Link
                href="/shop"
                className="inline-block px-3 py-1.5 md:px-4 md:py-2 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="divide-y divide-border">
                {orders.map((order) => (
                  <div key={order.id} className="px-4 md:px-5 py-3 md:py-4">
                    <div className="flex items-center justify-between mb-1.5 md:mb-2">
                      <p className="text-sm md:text-base font-medium text-foreground truncate mr-2">{order.order_number}</p>
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded-full capitalize flex-shrink-0 ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusIcon(order.status)}
                        <span className="hidden sm:inline">{order.status}</span>
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground mb-0.5 md:mb-1">
                      {order.order_items?.length || 0} item(s) • PKR {Number(order.total).toFixed(2)}
                    </p>
                    <p className="text-[10px] md:text-xs text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 md:px-5 py-2.5 md:py-3 border-t border-border">
                  <p className="text-[10px] md:text-xs text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </p>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="p-1 md:p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let page: number
                      if (totalPages <= 5) {
                        page = i + 1
                      } else if (currentPage <= 3) {
                        page = i + 1
                      } else if (currentPage >= totalPages - 2) {
                        page = totalPages - 4 + i
                      } else {
                        page = currentPage - 2 + i
                      }
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`min-w-[28px] md:min-w-[32px] h-7 md:h-8 text-[10px] md:text-xs font-medium rounded transition-colors ${
                            page === currentPage
                              ? "bg-accent text-accent-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    })}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="p-1 md:p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Wishlist / Quick Actions */}
        <div className="bg-card border border-border rounded-lg">
          <div className="px-4 md:px-5 py-3 md:py-4 border-b border-border flex items-center justify-between">
            <h2 className="text-sm md:text-base font-semibold text-foreground">
              {isAdmin ? "Quick Actions" : "My Wishlist"}
            </h2>
            {!isAdmin && (
              <Link
                href="/wishlist"
                className="text-accent text-xs md:text-sm font-medium flex items-center gap-1 hover:underline"
              >
                View All <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
              </Link>
            )}
          </div>

          {isAdmin ? (
            <div className="p-3 md:p-4 space-y-2 md:space-y-3">
              <Link
                href="/dashboard/products"
                className="flex items-center gap-2.5 md:gap-3 p-2.5 md:p-3 bg-background border border-border rounded-lg hover:border-accent transition-colors"
              >
                <Package className="w-4 h-4 md:w-5 md:h-5 text-accent flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">Manage Products</p>
                  <p className="text-xs text-muted-foreground hidden sm:block">Add, edit or remove products</p>
                </div>
              </Link>
              <Link
                href="/dashboard/orders"
                className="flex items-center gap-2.5 md:gap-3 p-2.5 md:p-3 bg-background border border-border rounded-lg hover:border-accent transition-colors"
              >
                <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-blue-500 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">View Orders</p>
                  <p className="text-xs text-muted-foreground hidden sm:block">Process and track orders</p>
                </div>
              </Link>
              <Link
                href="/dashboard/users"
                className="flex items-center gap-2.5 md:gap-3 p-2.5 md:p-3 bg-background border border-border rounded-lg hover:border-accent transition-colors"
              >
                <Users className="w-4 h-4 md:w-5 md:h-5 text-purple-500 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">Manage Users</p>
                  <p className="text-xs text-muted-foreground hidden sm:block">View and manage user accounts</p>
                </div>
              </Link>
            </div>
          ) : wishlistProducts.length === 0 ? (
            <div className="p-6 md:p-8 text-center">
              <Heart className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mb-4">Your wishlist is empty</p>
              <Link
                href="/shop"
                className="inline-block px-3 py-1.5 md:px-4 md:py-2 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {wishlistProducts.slice(0, 4).map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="flex items-center gap-3 md:gap-4 px-4 md:px-5 py-3 md:py-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base font-medium text-foreground truncate">{product.name}</p>
                    <p className="text-xs md:text-sm text-accent font-semibold">PKR {product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
