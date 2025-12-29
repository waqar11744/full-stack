-- ============================================
-- STORAGE BUCKET SETUP
-- Run this in Supabase SQL Editor
-- ============================================

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage bucket for category images
INSERT INTO storage.buckets (id, name, public)
VALUES ('categories', 'categories', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- STORAGE POLICIES
-- ============================================

-- Allow public read access to product images
CREATE POLICY "Public read access for products" ON storage.objects
FOR SELECT USING (bucket_id = 'products');

-- Allow admin to upload product images
CREATE POLICY "Admin upload product images" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'products'
  AND EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

-- Allow admin to update product images
CREATE POLICY "Admin update product images" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'products'
  AND EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

-- Allow admin to delete product images
CREATE POLICY "Admin delete product images" ON storage.objects
FOR DELETE USING (
  bucket_id = 'products'
  AND EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

-- Same policies for categories bucket
CREATE POLICY "Public read access for categories" ON storage.objects
FOR SELECT USING (bucket_id = 'categories');

CREATE POLICY "Admin upload category images" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'categories'
  AND EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Admin update category images" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'categories'
  AND EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Admin delete category images" ON storage.objects
FOR DELETE USING (
  bucket_id = 'categories'
  AND EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);
