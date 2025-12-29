"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Mail, Phone, MapPin, CreditCard, Loader2 } from "lucide-react"

export interface CheckoutFormData {
  email: string
  firstName: string
  lastName: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  country: string
  paymentMethod: string
  couponCode: string | null
}

interface CheckoutFormProps {
  currentStep: number
  onStepChange: (step: number) => void
  onPlaceOrder: (data: CheckoutFormData) => Promise<void>
  isProcessing?: boolean
  userEmail?: string
}

export function CheckoutForm({ currentStep, onStepChange, onPlaceOrder, isProcessing, userEmail }: CheckoutFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    coupon: "",
  })

  const [paymentMethod, setPaymentMethod] = useState("card")
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Pre-fill email from user
  useEffect(() => {
    if (userEmail && !formData.email) {
      setFormData(prev => ({ ...prev, email: userEmail }))
    }
  }, [userEmail])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleApplyCoupon = () => {
    if (formData.coupon.trim()) {
      setAppliedCoupon(formData.coupon)
      setFormData((prev) => ({ ...prev, coupon: "" }))
    }
  }

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.email) newErrors.email = "Email is required"
    if (!formData.firstName) newErrors.firstName = "First name is required"
    if (!formData.lastName) newErrors.lastName = "Last name is required"
    if (!formData.address) newErrors.address = "Address is required"
    if (!formData.city) newErrors.city = "City is required"
    if (!formData.state) newErrors.state = "State is required"
    if (!formData.zip) newErrors.zip = "ZIP code is required"
    if (!formData.country) newErrors.country = "Country is required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!validateStep1()) return
    }
    if (currentStep < 3) {
      onStepChange(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      onStepChange(currentStep - 1)
    }
  }

  const handlePlaceOrder = async () => {
    console.log("=== CheckoutForm: handlePlaceOrder CLICKED ===")
    const orderData: CheckoutFormData = {
      email: formData.email,
      firstName: formData.firstName,
      lastName: formData.lastName,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      country: formData.country,
      paymentMethod,
      couponCode: appliedCoupon,
    }
    console.log("Calling onPlaceOrder with data:", orderData)
    await onPlaceOrder(orderData)
    console.log("onPlaceOrder completed")
  }

  return (
    <div className="space-y-8">
      {/* Step Indicator */}
      <div className="flex gap-2 sm:gap-4">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex-1">
            <button
              onClick={() => onStepChange(step)}
              className={`w-full py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors mb-2 ${
                step === currentStep
                  ? "bg-accent text-accent-foreground"
                  : step < currentStep
                    ? "bg-green-500 text-white"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              Step {step}
            </button>
            <p className="text-xs text-muted-foreground text-center">
              {step === 1 && "Shipping"}
              {step === 2 && "Payment"}
              {step === 3 && "Review"}
            </p>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div>
        {/* Step 1: Shipping Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Shipping Information</h2>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>

            {/* Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="John"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Doe"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="(555) 123-4567"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Street Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Main St"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>

            {/* City, State, ZIP */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="New York"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="NY"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">ZIP Code</label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleInputChange}
                  placeholder="10001"
                  className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Country</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
              >
                <option value="">Select a country</option>
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="UK">United Kingdom</option>
                <option value="AU">Australia</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Payment Information */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Payment Information</h2>

            {/* Payment Method Selection */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Payment Method</label>
              <div className="space-y-3">
                {[
                  { id: "card", label: "Credit Card", icon: "💳" },
                  { id: "paypal", label: "PayPal", icon: "🅿️" },
                  { id: "applepay", label: "Apple Pay", icon: "🍎" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-4 h-4 cursor-pointer accent-accent"
                    />
                    <span className="ml-3 text-lg">{method.icon}</span>
                    <span className="ml-3 font-medium text-foreground">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Card Details (shown only for card payment) */}
            {paymentMethod === "card" && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="4111 1111 1111 1111"
                      maxLength="19"
                      className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      maxLength="5"
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength="4"
                      className="w-full px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Coupon Code */}
            <div className="border-t border-border pt-6">
              <label className="block text-sm font-semibold text-foreground mb-3">Promo Code</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={formData.coupon}
                  onChange={(e) => setFormData((prev) => ({ ...prev, coupon: e.target.value }))}
                  placeholder="Enter coupon code"
                  className="flex-1 px-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-colors"
                >
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <p className="text-sm text-green-600 mt-2">Coupon "{appliedCoupon}" applied! 10% discount.</p>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Order Review */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Review Your Order</h2>

            {/* Summary */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Shipping To:</h3>
                <p className="text-muted-foreground">
                  {formData.firstName} {formData.lastName}
                  <br />
                  {formData.address}
                  <br />
                  {formData.city}, {formData.state} {formData.zip}
                  <br />
                  {formData.country}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-semibold text-foreground mb-2">Payment Method:</h3>
                <p className="text-muted-foreground">
                  {paymentMethod === "card" && "💳 Credit Card"}
                  {paymentMethod === "paypal" && "🅿️ PayPal"}
                  {paymentMethod === "applepay" && "🍎 Apple Pay"}
                </p>
              </div>

              {appliedCoupon && (
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-green-600">✓ Promo code "{appliedCoupon}" applied (10% discount)</p>
                </div>
              )}
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
              <p className="text-sm text-muted-foreground">
                By placing this order, you agree to our terms and conditions. You will receive an order confirmation
                email at {formData.email || "your email"}.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 pt-6 border-t border-border">
        <button
          onClick={handlePrevStep}
          disabled={currentStep === 1 || isProcessing}
          className="px-6 py-3 border border-border rounded-lg font-semibold text-foreground hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Back
        </button>
        {currentStep === 3 ? (
          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              "Place Order"
            )}
          </button>
        ) : (
          <button
            onClick={handleNextStep}
            className="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  )
}
