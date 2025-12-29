// Database types for Supabase
// These match the schema defined in supabase/schema.sql

export interface Database {
  public: {
    Tables: {
      users: {
        Row: DbUser
        Insert: DbUserInsert
        Update: DbUserUpdate
      }
      categories: {
        Row: DbCategory
        Insert: DbCategoryInsert
        Update: DbCategoryUpdate
      }
      products: {
        Row: DbProduct
        Insert: DbProductInsert
        Update: DbProductUpdate
      }
      orders: {
        Row: DbOrder
        Insert: DbOrderInsert
        Update: DbOrderUpdate
      }
      order_items: {
        Row: DbOrderItem
        Insert: DbOrderItemInsert
        Update: DbOrderItemUpdate
      }
      coupons: {
        Row: DbCoupon
        Insert: DbCouponInsert
        Update: DbCouponUpdate
      }
      wishlist: {
        Row: DbWishlistItem
        Insert: DbWishlistItemInsert
        Update: DbWishlistItemUpdate
      }
      cart_items: {
        Row: DbCartItem
        Insert: DbCartItemInsert
        Update: DbCartItemUpdate
      }
      store_settings: {
        Row: DbStoreSetting
        Insert: DbStoreSettingInsert
        Update: DbStoreSettingUpdate
      }
    }
  }
}

// ============================================
// USERS
// ============================================
export interface DbUser {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  role: 'admin' | 'customer'
  is_blocked: boolean
  created_at: string
  updated_at: string
}

export interface DbUserInsert {
  id: string
  email: string
  full_name?: string | null
  phone?: string | null
  role?: 'admin' | 'customer'
  is_blocked?: boolean
}

export interface DbUserUpdate {
  email?: string
  full_name?: string | null
  phone?: string | null
  role?: 'admin' | 'customer'
  is_blocked?: boolean
}

// ============================================
// CATEGORIES
// ============================================
export interface DbCategory {
  id: string
  name: string
  slug: string
  image: string | null
  sort_order: number
  created_at: string
}

export interface DbCategoryInsert {
  name: string
  slug: string
  image?: string | null
  sort_order?: number
}

export interface DbCategoryUpdate {
  name?: string
  slug?: string
  image?: string | null
  sort_order?: number
}

// ============================================
// PRODUCTS
// ============================================
export interface ProductColor {
  name: string
  hex: string
}

export interface DbProduct {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  sale_price: number | null
  category_id: string | null
  stock: number
  rating: number
  reviews_count: number
  badge: 'New' | 'Sale' | 'Limited' | 'Popular' | null
  sizes: string[] | null
  colors: ProductColor[] | null
  specifications: Record<string, string> | null
  images: string[] | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface DbProductInsert {
  name: string
  slug: string
  description?: string | null
  price: number
  sale_price?: number | null
  category_id?: string | null
  stock?: number
  rating?: number
  reviews_count?: number
  badge?: 'New' | 'Sale' | 'Limited' | 'Popular' | null
  sizes?: string[] | null
  colors?: ProductColor[] | null
  specifications?: Record<string, string> | null
  images?: string[] | null
  is_active?: boolean
}

export interface DbProductUpdate {
  name?: string
  slug?: string
  description?: string | null
  price?: number
  sale_price?: number | null
  category_id?: string | null
  stock?: number
  rating?: number
  reviews_count?: number
  badge?: 'New' | 'Sale' | 'Limited' | 'Popular' | null
  sizes?: string[] | null
  colors?: ProductColor[] | null
  specifications?: Record<string, string> | null
  images?: string[] | null
  is_active?: boolean
}

// ============================================
// ORDERS
// ============================================
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface ShippingAddress {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface DbOrder {
  id: string
  order_number: string
  user_id: string | null
  status: OrderStatus
  subtotal: number
  shipping_cost: number
  tax_amount: number
  discount_amount: number
  total: number
  shipping_address: ShippingAddress
  payment_method: string | null
  payment_status: PaymentStatus
  coupon_code: string | null
  created_at: string
  updated_at: string
}

export interface DbOrderInsert {
  user_id?: string | null
  status?: OrderStatus
  subtotal: number
  shipping_cost?: number
  tax_amount?: number
  discount_amount?: number
  total: number
  shipping_address: ShippingAddress
  payment_method?: string | null
  payment_status?: PaymentStatus
  coupon_code?: string | null
}

export interface DbOrderUpdate {
  status?: OrderStatus
  shipping_cost?: number
  tax_amount?: number
  discount_amount?: number
  total?: number
  shipping_address?: ShippingAddress
  payment_method?: string | null
  payment_status?: PaymentStatus
  coupon_code?: string | null
}

// ============================================
// ORDER ITEMS
// ============================================
export interface DbOrderItem {
  id: string
  order_id: string
  product_id: string | null
  product_name: string
  product_image: string | null
  product_price: number
  quantity: number
  size: string | null
  color: string | null
  created_at: string
}

export interface DbOrderItemInsert {
  order_id: string
  product_id?: string | null
  product_name: string
  product_image?: string | null
  product_price: number
  quantity: number
  size?: string | null
  color?: string | null
}

export interface DbOrderItemUpdate {
  quantity?: number
  size?: string | null
  color?: string | null
}

// ============================================
// COUPONS
// ============================================
export interface DbCoupon {
  id: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_order_amount: number
  max_uses: number | null
  used_count: number
  valid_from: string
  valid_until: string | null
  is_active: boolean
  created_at: string
}

export interface DbCouponInsert {
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_order_amount?: number
  max_uses?: number | null
  valid_from?: string
  valid_until?: string | null
  is_active?: boolean
}

export interface DbCouponUpdate {
  code?: string
  discount_type?: 'percentage' | 'fixed'
  discount_value?: number
  min_order_amount?: number
  max_uses?: number | null
  used_count?: number
  valid_from?: string
  valid_until?: string | null
  is_active?: boolean
}

// ============================================
// WISHLIST
// ============================================
export interface DbWishlistItem {
  id: string
  user_id: string
  product_id: string
  created_at: string
}

export interface DbWishlistItemInsert {
  user_id: string
  product_id: string
}

export interface DbWishlistItemUpdate {
  user_id?: string
  product_id?: string
}

// ============================================
// CART ITEMS
// ============================================
export interface DbCartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  size: string | null
  color: string | null
  created_at: string
  updated_at: string
}

export interface DbCartItemInsert {
  user_id: string
  product_id: string
  quantity?: number
  size?: string | null
  color?: string | null
}

export interface DbCartItemUpdate {
  quantity?: number
  size?: string | null
  color?: string | null
}

// ============================================
// STORE SETTINGS
// ============================================
export interface DbStoreSetting {
  id: string
  key: string
  value: Record<string, unknown>
  updated_at: string
}

export interface DbStoreSettingInsert {
  key: string
  value: Record<string, unknown>
}

export interface DbStoreSettingUpdate {
  key?: string
  value?: Record<string, unknown>
}

// ============================================
// JOINED TYPES (for queries with relations)
// ============================================
export interface DbProductWithCategory extends DbProduct {
  categories: DbCategory | null
}

export interface DbOrderWithItems extends DbOrder {
  order_items: DbOrderItem[]
}

export interface DbOrderWithUser extends DbOrder {
  users: DbUser | null
}
