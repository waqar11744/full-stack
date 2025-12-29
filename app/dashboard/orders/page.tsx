"use client"

import { useState, useEffect } from "react"
import {
  ShoppingBag,
  Search,
  Eye,
  X,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/hooks"

interface OrderItem {
  id: string
  product_name: string
  quantity: number
  product_price: number
}

interface Order {
  id: string
  order_number: string
  user_id: string
  total: number
  subtotal: number
  tax: number
  shipping: number
  status: string
  payment_status: string
  payment_method: string
  shipping_address: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zip: string
  }
  created_at: string
  order_items: OrderItem[]
  users?: { full_name: string; email: string }
}

const ITEMS_PER_PAGE = 10

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [pageLoading, setPageLoading] = useState(false)

  const isAdmin = user?.role === "admin"
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  useEffect(() => {
    fetchOrders()
  }, [user, isAdmin, currentPage, statusFilter])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [statusFilter])

  const fetchOrders = async () => {
    if (!user) return

    setPageLoading(true)

    const from = (currentPage - 1) * ITEMS_PER_PAGE
    const to = from + ITEMS_PER_PAGE - 1

    // Build count query - use id instead of * for efficiency
    let countQuery = supabase
      .from("orders")
      .select("id", { count: "exact", head: true })

    if (!isAdmin) {
      countQuery = countQuery.eq("user_id", user.id)
    }
    if (statusFilter !== "all") {
      countQuery = countQuery.eq("status", statusFilter)
    }

    // Build data query - removed product_image from order_items
    let dataQuery = supabase
      .from("orders")
      .select(`
        *,
        order_items(id, product_name, quantity, product_price),
        users(full_name, email)
      `)
      .order("created_at", { ascending: false })
      .range(from, to)

    if (!isAdmin) {
      dataQuery = dataQuery.eq("user_id", user.id)
    }
    if (statusFilter !== "all") {
      dataQuery = dataQuery.eq("status", statusFilter)
    }

    // Run BOTH queries in parallel
    const [countResult, dataResult] = await Promise.all([countQuery, dataQuery])

    setTotalCount(countResult.count || 0)

    if (dataResult.data) {
      setOrders(dataResult.data as Order[])
    }
    setLoading(false)
    setPageLoading(false)
  }

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", orderId)

    if (!error) {
      setOrders(orders.map((o) =>
        o.id === orderId ? { ...o, status: newStatus } : o
      ))
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus })
      }
    }
  }

  const updatePaymentStatus = async (orderId: string, newPaymentStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ payment_status: newPaymentStatus, updated_at: new Date().toISOString() })
      .eq("id", orderId)

    if (!error) {
      setOrders(orders.map((o) =>
        o.id === orderId ? { ...o, payment_status: newPaymentStatus } : o
      ))
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, payment_status: newPaymentStatus })
      }
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "shipped":
        return <Truck className="w-4 h-4 text-blue-500" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />
      case "processing":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-orange-500" />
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
      case "confirmed":
        return "bg-emerald-500/10 text-emerald-500"
      case "processing":
        return "bg-yellow-500/10 text-yellow-500"
      case "pending":
        return "bg-orange-500/10 text-orange-500"
      case "cancelled":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/10 text-green-500"
      case "pending":
        return "bg-orange-500/10 text-orange-500"
      case "failed":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  // Filter only by search (status filter is handled server-side)
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.shipping_address?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.shipping_address?.email?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages)
      }
    }
    return pages
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
          {isAdmin ? "All Orders" : "My Orders"}
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
          {isAdmin ? "Manage and track all customer orders" : "Track your order history"}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 md:px-4 py-2 pl-9 md:pl-10 text-sm bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 md:px-4 py-2 text-sm bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <option value="all">All Status</option>
          <option value="confirmed">Confirmed</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      {loading || pageLoading ? (
        <div className="flex flex-col items-center justify-center py-8 md:py-12">
          <div className="w-6 h-6 md:w-8 md:h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-muted-foreground mt-3">Loading orders...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="text-center py-8 md:py-12 bg-card border border-border rounded-lg">
          <ShoppingBag className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
          <h3 className="text-base md:text-lg font-medium text-foreground mb-1 md:mb-2">No orders found</h3>
          <p className="text-sm text-muted-foreground">
            {searchQuery || statusFilter !== "all"
              ? "Try adjusting your filters"
              : "No orders have been placed yet"}
          </p>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Order</th>
                  {isAdmin && (
                    <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hidden lg:table-cell">Customer</th>
                  )}
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Total</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hidden md:table-cell">Payment</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-right px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <p className="text-xs md:text-sm font-medium text-foreground truncate max-w-[120px] md:max-w-none">{order.order_number}</p>
                      <p className="text-[10px] md:text-xs text-muted-foreground">
                        {order.order_items?.length || 0} item(s)
                      </p>
                    </td>
                    {isAdmin && (
                      <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 hidden lg:table-cell">
                        <p className="text-sm text-foreground truncate max-w-[150px]">{order.shipping_address?.name || order.users?.full_name}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                          {order.shipping_address?.email || order.users?.email}
                        </p>
                      </td>
                    )}
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 text-xs md:text-sm text-muted-foreground whitespace-nowrap">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 text-xs md:text-sm text-foreground font-medium whitespace-nowrap">
                      PKR {Number(order.total).toFixed(2)}
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 hidden md:table-cell">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded-full ${
                          order.payment_method === "stripe"
                            ? "bg-purple-500/10 text-purple-500"
                            : "bg-green-500/10 text-green-500"
                        }`}
                      >
                        {order.payment_method === "stripe" ? "Stripe" : "COD"}
                      </span>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded-full capitalize ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {getStatusIcon(order.status)}
                        <span className="hidden sm:inline">{order.status}</span>
                      </span>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalCount > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 md:px-6 py-3 md:py-4 border-t border-border">
              <p className="text-xs md:text-sm text-muted-foreground">
                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of {totalCount} orders
              </p>
              {totalPages > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {getPageNumbers().map((page, index) => (
                    <button
                      key={index}
                      onClick={() => typeof page === "number" && handlePageChange(page)}
                      disabled={page === "..."}
                      className={`min-w-[32px] md:min-w-[36px] h-8 md:h-9 text-xs md:text-sm font-medium rounded-lg transition-colors ${
                        page === currentPage
                          ? "bg-accent text-accent-foreground"
                          : page === "..."
                          ? "text-muted-foreground cursor-default"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 md:p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-border sticky top-0 bg-card z-10">
              <div className="min-w-0 flex-1">
                <h2 className="text-sm md:text-lg font-semibold text-foreground truncate">
                  Order {selectedOrder.order_number}
                </h2>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {new Date(selectedOrder.created_at).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 md:p-2 hover:bg-muted rounded-lg transition-colors ml-2"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            <div className="p-4 md:p-6 space-y-4 md:space-y-6">
              {/* Status Update (Admin Only) */}
              {isAdmin && (
                <div className="space-y-3 md:space-y-4">
                  {/* Order Status */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-foreground mb-2 md:mb-3">
                      Order Status
                    </label>
                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                      {[
                        { value: "confirmed", label: "Confirmed", icon: CheckCircle, color: "emerald" },
                        { value: "processing", label: "Processing", icon: Clock, color: "yellow" },
                        { value: "shipped", label: "Shipped", icon: Truck, color: "blue" },
                        { value: "delivered", label: "Delivered", icon: CheckCircle, color: "green" },
                      ].map((status) => {
                        const Icon = status.icon
                        const isActive = selectedOrder.status === status.value
                        return (
                          <button
                            key={status.value}
                            onClick={() => updateOrderStatus(selectedOrder.id, status.value)}
                            className={`flex items-center gap-1.5 px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                              isActive
                                ? status.color === "emerald"
                                  ? "bg-emerald-500 text-white"
                                  : status.color === "yellow"
                                  ? "bg-yellow-500 text-white"
                                  : status.color === "blue"
                                  ? "bg-blue-500 text-white"
                                  : "bg-green-500 text-white"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            <span className="hidden sm:inline">{status.label}</span>
                            <span className="sm:hidden">{status.label.slice(0, 4)}</span>
                          </button>
                        )
                      })}
                      <button
                        onClick={() => updateOrderStatus(selectedOrder.id, "cancelled")}
                        className={`flex items-center gap-1.5 px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                          selectedOrder.status === "cancelled"
                            ? "bg-red-500 text-white"
                            : "bg-muted text-muted-foreground hover:bg-red-500/20 hover:text-red-500"
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        Cancel
                      </button>
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div>
                    <label className="block text-xs md:text-sm font-medium text-foreground mb-2 md:mb-3">
                      Payment
                    </label>

                    {/* Payment Method Badge */}
                    <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                      <span className="text-xs md:text-sm text-muted-foreground">Method:</span>
                      <span className={`px-2 md:px-3 py-0.5 md:py-1 text-xs md:text-sm font-medium rounded-full ${
                        selectedOrder.payment_method === "stripe"
                          ? "bg-purple-500/10 text-purple-500"
                          : "bg-green-500/10 text-green-500"
                      }`}>
                        {selectedOrder.payment_method === "stripe" ? "Stripe" : "Cash on Delivery"}
                      </span>
                    </div>

                    {/* Payment Status Toggle (COD only) */}
                    {selectedOrder.payment_method !== "stripe" && (
                      <>
                        <div className="flex items-center gap-2 md:gap-3">
                          <button
                            onClick={() => updatePaymentStatus(selectedOrder.id, "pending")}
                            className={`flex items-center gap-1.5 px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                              selectedOrder.payment_status === "pending" || !selectedOrder.payment_status
                                ? "bg-orange-500 text-white"
                                : "bg-muted text-muted-foreground hover:bg-orange-500/20 hover:text-orange-500"
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            Pending
                          </button>
                          <button
                            onClick={() => updatePaymentStatus(selectedOrder.id, "paid")}
                            className={`flex items-center gap-1.5 px-2.5 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
                              selectedOrder.payment_status === "paid"
                                ? "bg-green-500 text-white"
                                : "bg-muted text-muted-foreground hover:bg-green-500/20 hover:text-green-500"
                            }`}
                          >
                            <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            Paid
                          </button>
                        </div>
                        <p className="text-[10px] md:text-xs text-muted-foreground mt-1.5 md:mt-2">
                          Mark as paid when COD payment is collected
                        </p>
                      </>
                    )}

                    {/* Stripe Auto-Paid Info */}
                    {selectedOrder.payment_method === "stripe" && (
                      <div className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-green-500/10 text-green-500 rounded-lg text-xs md:text-sm">
                        <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span className="font-medium">Paid via Stripe</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Order Items */}
              <div>
                <h3 className="text-xs md:text-sm font-medium text-foreground mb-2 md:mb-3">Order Items</h3>
                <div className="space-y-2 md:space-y-3">
                  {selectedOrder.order_items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 md:gap-4 p-2.5 md:p-3 bg-background border border-border rounded-lg"
                    >
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs md:text-sm font-medium text-foreground truncate">{item.product_name}</p>
                        <p className="text-[10px] md:text-sm text-muted-foreground">
                          Qty: {item.quantity} x PKR {Number(item.product_price).toFixed(2)}
                        </p>
                      </div>
                      <p className="text-xs md:text-sm font-medium text-foreground flex-shrink-0">
                        PKR {(item.quantity * Number(item.product_price)).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              {selectedOrder.shipping_address && (
                <div>
                  <h3 className="text-xs md:text-sm font-medium text-foreground mb-2 md:mb-3">Shipping Address</h3>
                  <div className="p-3 md:p-4 bg-background border border-border rounded-lg">
                    <p className="text-sm font-medium text-foreground">{selectedOrder.shipping_address.name}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{selectedOrder.shipping_address.address}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {selectedOrder.shipping_address.city}, {selectedOrder.shipping_address.state}{" "}
                      {selectedOrder.shipping_address.zip}
                    </p>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1.5 md:mt-2">{selectedOrder.shipping_address.phone}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{selectedOrder.shipping_address.email}</p>
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div>
                <h3 className="text-xs md:text-sm font-medium text-foreground mb-2 md:mb-3">Order Summary</h3>
                <div className="p-3 md:p-4 bg-background border border-border rounded-lg space-y-1.5 md:space-y-2">
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">PKR {Number(selectedOrder.subtotal || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">
                      {Number(selectedOrder.shipping || 0) === 0 ? "FREE" : `PKR ${Number(selectedOrder.shipping).toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="text-foreground">PKR {Number(selectedOrder.tax || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm font-medium pt-1.5 md:pt-2 border-t border-border">
                    <span className="text-foreground">Total</span>
                    <span className="text-accent">PKR {Number(selectedOrder.total).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
