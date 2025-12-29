"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  AlertTriangle,
} from "lucide-react"
import { supabase } from "@/lib/supabase"

interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  lowStockProducts: number
}

interface RecentOrder {
  id: string
  order_number: string
  total: number
  status: string
  created_at: string
  shipping_address: { fullName: string; email: string }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    lowStockProducts: 0,
  })
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Run all count queries in parallel - OPTIMIZED
        const [
          productsCountResult,
          lowStockCountResult,
          customerCountResult,
          ordersCountResult,
          revenueResult,
          recentOrdersResult
        ] = await Promise.all([
          // Products count
          supabase.from("products").select("id", { count: "exact", head: true }),
          // Low stock count (stock < 10)
          supabase.from("products").select("id", { count: "exact", head: true }).lt("stock", 10),
          // Customers count
          supabase.from("users").select("id", { count: "exact", head: true }).eq("role", "customer"),
          // Orders count
          supabase.from("orders").select("id", { count: "exact", head: true }),
          // Revenue - use aggregate function via RPC or sum in DB (fallback: fetch only totals)
          supabase.from("orders").select("total"),
          // Recent orders - only fetch what we need
          supabase
            .from("orders")
            .select("id, order_number, total, status, created_at, shipping_address")
            .order("created_at", { ascending: false })
            .limit(5)
        ])

        const totalRevenue = revenueResult.data?.reduce((sum, order) => sum + Number(order.total), 0) || 0

        setStats({
          totalRevenue,
          totalOrders: ordersCountResult.count || 0,
          totalCustomers: customerCountResult.count || 0,
          totalProducts: productsCountResult.count || 0,
          lowStockProducts: lowStockCountResult.count || 0,
        })

        setRecentOrders(recentOrdersResult.data || [])
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const statCards = [
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "bg-green-500",
      trend: "+12.5%",
      trendUp: true,
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
      color: "bg-blue-500",
      trend: "+8.2%",
      trendUp: true,
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers.toString(),
      icon: Users,
      color: "bg-purple-500",
      trend: "+5.1%",
      trendUp: true,
    },
    {
      title: "Total Products",
      value: stats.totalProducts.toString(),
      icon: Package,
      color: "bg-orange-500",
      trend: "0%",
      trendUp: true,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-500/10 text-green-500"
      case "shipped":
        return "bg-blue-500/10 text-blue-500"
      case "processing":
        return "bg-yellow-500/10 text-yellow-500"
      case "pending":
        return "bg-gray-500/10 text-gray-500"
      case "cancelled":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.title}
              className="bg-background border border-border rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
                    stat.trendUp ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stat.trendUp ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.trend}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          )
        })}
      </div>

      {/* Low Stock Alert */}
      {stats.lowStockProducts > 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">Low Stock Alert</p>
            <p className="text-sm text-muted-foreground">
              {stats.lowStockProducts} product{stats.lowStockProducts > 1 ? "s" : ""} with low stock (less than 10 items)
            </p>
          </div>
          <Link
            href="/admin/products?filter=low-stock"
            className="text-yellow-600 hover:text-yellow-500 font-medium text-sm flex items-center gap-1"
          >
            View <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Recent Orders */}
      <div className="bg-background border border-border rounded-xl">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-accent hover:text-accent/80 text-sm font-medium flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No orders yet. Orders will appear here when customers make purchases.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recentOrders.map((order) => (
              <div key={order.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{order.order_number}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.shipping_address?.fullName || "Guest"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    ${Number(order.total).toFixed(2)}
                  </p>
                  <span
                    className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full capitalize ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/admin/products/add"
          className="bg-background border border-border rounded-xl p-4 hover:border-accent transition-colors group"
        >
          <Package className="w-8 h-8 text-accent mb-2" />
          <p className="font-medium text-foreground group-hover:text-accent">Add Product</p>
          <p className="text-sm text-muted-foreground">Create a new product</p>
        </Link>

        <Link
          href="/admin/orders"
          className="bg-background border border-border rounded-xl p-4 hover:border-accent transition-colors group"
        >
          <ShoppingCart className="w-8 h-8 text-accent mb-2" />
          <p className="font-medium text-foreground group-hover:text-accent">Manage Orders</p>
          <p className="text-sm text-muted-foreground">View and update orders</p>
        </Link>

        <Link
          href="/admin/customers"
          className="bg-background border border-border rounded-xl p-4 hover:border-accent transition-colors group"
        >
          <Users className="w-8 h-8 text-accent mb-2" />
          <p className="font-medium text-foreground group-hover:text-accent">View Customers</p>
          <p className="text-sm text-muted-foreground">Manage customer accounts</p>
        </Link>

        <Link
          href="/admin/coupons"
          className="bg-background border border-border rounded-xl p-4 hover:border-accent transition-colors group"
        >
          <DollarSign className="w-8 h-8 text-accent mb-2" />
          <p className="font-medium text-foreground group-hover:text-accent">Create Coupon</p>
          <p className="text-sm text-muted-foreground">Add discount codes</p>
        </Link>
      </div>
    </div>
  )
}
