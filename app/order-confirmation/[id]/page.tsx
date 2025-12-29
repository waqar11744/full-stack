"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Check, Mail, Phone, Package, Loader2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useParams, useSearchParams } from "next/navigation"
import { supabase } from "@/lib/supabase"

interface OrderItem {
  id: string
  product_name: string
  product_image: string
  product_price: number
  quantity: number
}

interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  country: string
}

interface Order {
  id: string
  order_number: string
  status: string
  payment_status: string
  subtotal: number
  shipping_cost: number
  tax_amount: number
  discount_amount: number
  total: number
  shipping_address: ShippingAddress
  created_at: string
}

export default function OrderConfirmationPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [order, setOrder] = useState<Order | null>(null)
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)
  const params = useParams()
  const searchParams = useSearchParams()
  const orderId = params.id as string
  const sessionId = searchParams.get("session_id")

  useEffect(() => {
    async function fetchOrder() {
      if (!orderId) return

      // Fetch order
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .select("*")
        .eq("id", orderId)
        .single()

      if (orderError) {
        console.error("Error fetching order:", orderError)
        setLoading(false)
        return
      }

      setOrder(orderData)

      // Update payment status if coming from Stripe success
      if (sessionId && orderData.payment_status === "pending") {
        await supabase
          .from("orders")
          .update({ payment_status: "paid", status: "confirmed" })
          .eq("id", orderId)

        setOrder({ ...orderData, payment_status: "paid", status: "confirmed" })
      }

      // Fetch order items
      const { data: itemsData, error: itemsError } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", orderId)

      if (itemsError) {
        console.error("Error fetching order items:", itemsError)
      } else {
        setOrderItems(itemsData || [])
      }

      setLoading(false)
    }

    fetchOrder()
  }, [orderId, sessionId])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Header
          onCartClick={() => {}}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={() => {}}
        />
        <main className="max-w-3xl mx-auto px-4 py-12 text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Order Not Found</h1>
          <p className="text-muted-foreground mb-6">We couldn't find the order you're looking for.</p>
          <Link
            href="/shop"
            className="inline-block px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg"
          >
            Continue Shopping
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const shipping = order.shipping_address

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => {}}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => {}}
      />

      <main className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground mb-2">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>
          <p className="text-sm text-muted-foreground">
            Order Number: <span className="font-mono font-bold text-foreground">{order.order_number}</span>
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-card border border-border rounded-lg p-8 mb-8 space-y-6">
          {/* Status Timeline */}
          <div>
            <h2 className="font-bold text-foreground mb-4">Order Status</h2>
            <div className="space-y-3">
              {[
                { status: "Order Confirmed", date: "Today", active: true },
                { status: "Processing", date: "Soon", active: order.status === "processing" },
                { status: "Shipped", date: "In 2-3 days", active: order.status === "shipped" },
                { status: "Delivered", date: "In 5-7 days", active: order.status === "delivered" },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      item.active || idx === 0 ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.active || idx === 0 ? <Check className="w-5 h-5" /> : idx + 1}
                  </div>
                  <div>
                    <p className={`font-medium ${item.active || idx === 0 ? "text-foreground" : "text-muted-foreground"}`}>
                      {item.status}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t border-border pt-6">
            <h3 className="font-bold text-foreground mb-4">Order Items</h3>
            <div className="space-y-3">
              {orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between pb-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.product_name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-foreground">PKR {(item.product_price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="border-t border-border pt-6 space-y-2">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>PKR {order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{order.shipping_cost === 0 ? "FREE" : `PKR ${order.shipping_cost.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>PKR {order.tax_amount.toFixed(2)}</span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-PKR {order.discount_amount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg text-foreground pt-2 border-t border-border">
              <span>Total</span>
              <span className="text-accent">PKR {order.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="border-t border-border pt-6">
            <h3 className="font-bold text-foreground mb-3">Shipping Address</h3>
            <p className="text-muted-foreground text-sm">
              {shipping.firstName} {shipping.lastName}
              <br />
              {shipping.address}
              <br />
              {shipping.city}, {shipping.state} {shipping.zip}
              <br />
              {shipping.country}
            </p>
          </div>

          {/* Payment Status */}
          <div className="border-t border-border pt-6">
            <h3 className="font-bold text-foreground mb-3">Payment Status</h3>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              order.payment_status === "paid"
                ? "bg-green-500/10 text-green-600"
                : "bg-yellow-500/10 text-yellow-600"
            }`}>
              {order.payment_status === "paid" ? "Paid" : "Pending"}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 mb-12">
          <Link
            href="/shop"
            className="block w-full py-4 bg-accent text-accent-foreground font-bold rounded-lg hover:bg-accent/90 transition-colors text-center"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Support Section */}
        <div className="bg-muted/50 rounded-lg p-6 space-y-4">
          <h3 className="font-bold text-foreground">Need Help?</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-accent" />
              <span>Email: support@artefact.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-accent" />
              <span>Phone: 1-800-ARTEFACT</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            A confirmation email has been sent to {shipping.email} with your order details.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}
