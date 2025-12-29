-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Run this AFTER schema.sql
-- ============================================

-- ============================================
-- ENABLE RLS ON ALL TABLES
-- ============================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

-- ============================================
-- HELPER FUNCTION: Check if user is admin
-- ============================================
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM users
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- USERS POLICIES
-- ============================================
-- Users can read their own profile
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (id = auth.uid());

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (id = auth.uid())
  WITH CHECK (id = auth.uid() AND role = 'customer'); -- Prevent role change

-- Admin can do everything
CREATE POLICY "Admin full access on users" ON users
  FOR ALL USING (is_admin());

-- ============================================
-- CATEGORIES POLICIES
-- ============================================
-- Anyone can view categories
CREATE POLICY "Anyone can view categories" ON categories
  FOR SELECT USING (true);

-- Only admin can modify
CREATE POLICY "Admin full access on categories" ON categories
  FOR ALL USING (is_admin());

-- ============================================
-- PRODUCTS POLICIES
-- ============================================
-- Anyone can view active products
CREATE POLICY "Anyone can view active products" ON products
  FOR SELECT USING (is_active = true);

-- Admin can view all products
CREATE POLICY "Admin can view all products" ON products
  FOR SELECT USING (is_admin());

-- Only admin can insert/update/delete
CREATE POLICY "Admin can insert products" ON products
  FOR INSERT WITH CHECK (is_admin());

CREATE POLICY "Admin can update products" ON products
  FOR UPDATE USING (is_admin());

CREATE POLICY "Admin can delete products" ON products
  FOR DELETE USING (is_admin());

-- ============================================
-- ORDERS POLICIES
-- ============================================
-- Users can view their own orders
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (user_id = auth.uid());

-- Users can create their own orders
CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (user_id = auth.uid());

-- Admin full access
CREATE POLICY "Admin full access on orders" ON orders
  FOR ALL USING (is_admin());

-- ============================================
-- ORDER ITEMS POLICIES
-- ============================================
-- Users can view their order items
CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Users can insert order items for their orders
CREATE POLICY "Users can insert order items" ON order_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- Admin full access
CREATE POLICY "Admin full access on order items" ON order_items
  FOR ALL USING (is_admin());

-- ============================================
-- COUPONS POLICIES
-- ============================================
-- Anyone can view active valid coupons
CREATE POLICY "View active coupons" ON coupons
  FOR SELECT USING (
    is_active = true
    AND (valid_until IS NULL OR valid_until > now())
  );

-- Admin full access
CREATE POLICY "Admin full access on coupons" ON coupons
  FOR ALL USING (is_admin());

-- ============================================
-- WISHLIST POLICIES
-- ============================================
-- Users manage their own wishlist
CREATE POLICY "Users manage own wishlist" ON wishlist
  FOR ALL USING (user_id = auth.uid());

-- Admin can view all wishlists
CREATE POLICY "Admin can view wishlists" ON wishlist
  FOR SELECT USING (is_admin());

-- ============================================
-- CART ITEMS POLICIES
-- ============================================
-- Users manage their own cart
CREATE POLICY "Users manage own cart" ON cart_items
  FOR ALL USING (user_id = auth.uid());

-- Admin can view all carts
CREATE POLICY "Admin can view carts" ON cart_items
  FOR SELECT USING (is_admin());

-- ============================================
-- STORE SETTINGS POLICIES
-- ============================================
-- Anyone can read settings
CREATE POLICY "Anyone can view settings" ON store_settings
  FOR SELECT USING (true);

-- Only admin can modify
CREATE POLICY "Admin can modify settings" ON store_settings
  FOR ALL USING (is_admin());
