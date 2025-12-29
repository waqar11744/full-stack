-- ============================================
-- SEED DATA FOR ARTEFACT E-COMMERCE
-- Run this AFTER schema.sql and rls-policies.sql
-- ============================================

-- ============================================
-- CATEGORIES
-- ============================================
INSERT INTO categories (name, slug, sort_order) VALUES
  ('Wallets', 'wallets', 1),
  ('Caps', 'caps', 2),
  ('Handmade Bags', 'handmade-bags', 3),
  ('Bracelets', 'bracelets', 4)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- PRODUCTS
-- ============================================

-- Get category IDs
DO $$
DECLARE
  wallets_id UUID;
  caps_id UUID;
  bags_id UUID;
  bracelets_id UUID;
BEGIN
  SELECT id INTO wallets_id FROM categories WHERE slug = 'wallets';
  SELECT id INTO caps_id FROM categories WHERE slug = 'caps';
  SELECT id INTO bags_id FROM categories WHERE slug = 'handmade-bags';
  SELECT id INTO bracelets_id FROM categories WHERE slug = 'bracelets';

  -- Insert products
  INSERT INTO products (name, slug, description, price, category_id, stock, rating, reviews_count, badge, sizes, colors, specifications, images, is_active) VALUES

  -- WALLETS
  (
    'Premium Leather Wallet',
    'premium-leather-wallet',
    'Handcrafted leather wallet with traditional textile pattern, featuring geometric designs and premium leather trim.',
    349.99,
    wallets_id,
    12,
    4.8,
    128,
    'New',
    ARRAY['One Size'],
    '[{"name": "Black", "hex": "#000000"}, {"name": "Traditional Pattern", "hex": "#8B4513"}]'::JSONB,
    '{"material": "Genuine leather with traditional textile", "dimensions": "7\" x 4\" x 1\"", "weight": "0.3 lbs", "lining": "Textile pattern"}'::JSONB,
    ARRAY['/premium-leather-wallet.webp'],
    true
  ),
  (
    'Luxury Bedding Set',
    'luxury-bedding-set',
    'Egyptian cotton bedding set with premium thread count.',
    349.99,
    wallets_id,
    11,
    4.9,
    267,
    'Limited',
    ARRAY['Twin', 'Full', 'Queen', 'King'],
    '[{"name": "Ivory", "hex": "#FFFFF0"}, {"name": "Sage", "hex": "#9CAF88"}, {"name": "Charcoal", "hex": "#36454F"}]'::JSONB,
    '{"material": "Egyptian cotton", "threadCount": "1000 TC", "includes": "Duvet cover, sheets, pillowcases", "care": "Machine wash warm"}'::JSONB,
    ARRAY['/luxury-cotton-bedding-set.jpg'],
    true
  ),
  (
    'Vintage Desk Lamp',
    'vintage-desk-lamp',
    'Mid-century modern desk lamp with adjustable arm and LED bulb.',
    129.99,
    wallets_id,
    8,
    4.6,
    92,
    'New',
    ARRAY['One Size'],
    '[{"name": "Brass", "hex": "#B8860B"}, {"name": "Black", "hex": "#000000"}]'::JSONB,
    '{"style": "Mid-century modern", "height": "Adjustable 20-28\"", "base": "Cast iron", "bulb": "LED included"}'::JSONB,
    ARRAY['/vintage-desk-lamp-design.jpg'],
    true
  ),
  (
    'Artisan Candle Set',
    'artisan-candle-set',
    'Hand-poured soy candles with natural fragrances.',
    84.99,
    wallets_id,
    19,
    4.9,
    209,
    'Popular',
    ARRAY['4-piece set', '6-piece set'],
    '[{"name": "Assorted", "hex": "#F5E6D3"}]'::JSONB,
    '{"wax": "100% soy wax", "burnTime": "40 hours per candle", "fragrances": "Natural essential oils", "container": "Reusable glass jars"}'::JSONB,
    ARRAY['/luxury-scented-candle-set.jpg'],
    true
  ),

  -- CAPS
  (
    'Minimalist Watch',
    'minimalist-watch',
    'Sleek watch with clean design, genuine leather strap, and precision movement.',
    199.99,
    caps_id,
    18,
    4.9,
    256,
    'Popular',
    ARRAY['Standard'],
    '[{"name": "Silver", "hex": "#C0C0C0"}, {"name": "Gold", "hex": "#FFD700"}, {"name": "Rose Gold", "hex": "#B76E79"}]'::JSONB,
    '{"caseMaterial": "Stainless steel", "strapMaterial": "Genuine leather", "waterResistance": "30m", "batteryLife": "4 years"}'::JSONB,
    ARRAY['/minimalist-watch-elegant-design.jpg'],
    true
  ),
  (
    'Artisan Coffee Maker',
    'artisan-coffee-maker',
    'Handcrafted pour-over coffee maker with ceramic and walnut accents.',
    124.99,
    caps_id,
    14,
    4.8,
    167,
    'New',
    ARRAY['12 oz capacity', '20 oz capacity'],
    '[{"name": "Natural Wood", "hex": "#8B7355"}]'::JSONB,
    '{"capacity": "12 oz / 20 oz", "material": "Ceramic & Walnut", "brewer": "Pour-over", "maintenance": "Hand wash"}'::JSONB,
    ARRAY['/artisan-coffee-maker-design.jpg'],
    true
  ),
  (
    'Sustainable Water Bottle',
    'sustainable-water-bottle',
    'Insulated stainless steel water bottle with eco-friendly design.',
    49.99,
    caps_id,
    52,
    4.8,
    156,
    NULL,
    ARRAY['500ml', '750ml', '1L'],
    '[{"name": "Sage", "hex": "#9CAF88"}, {"name": "Navy", "hex": "#000080"}, {"name": "Cream", "hex": "#FFFDD0"}]'::JSONB,
    '{"material": "Stainless steel", "insulation": "Double-wall vacuum", "capacity": "500ml / 750ml / 1L", "temperature": "Keeps cold for 24 hours"}'::JSONB,
    ARRAY['/eco-friendly-water-bottle.png'],
    true
  ),
  (
    'Designer Sunglasses',
    'designer-sunglasses',
    'UV-protected designer sunglasses with scratch-resistant lenses.',
    199.99,
    caps_id,
    19,
    4.7,
    134,
    'Sale',
    ARRAY['One Size'],
    '[{"name": "Black", "hex": "#000000"}, {"name": "Tortoise", "hex": "#CD7F32"}]'::JSONB,
    '{"lensType": "Polarized UV400", "frameStyle": "Oversized", "material": "Acetate", "included": "Protective case & cleaning cloth"}'::JSONB,
    ARRAY['/designer-sunglasses-premium-style.jpg'],
    true
  ),
  (
    'Essential Oil Diffuser',
    'essential-oil-diffuser',
    'Ultrasonic essential oil diffuser with ambient lighting.',
    74.99,
    caps_id,
    27,
    4.8,
    178,
    NULL,
    ARRAY['Standard'],
    '[{"name": "White", "hex": "#FFFFFF"}, {"name": "Wood", "hex": "#8B7355"}]'::JSONB,
    '{"capacity": "300ml", "runtimePerFill": "10 hours", "diffusionModes": "2 modes", "lighting": "7-color ambient light"}'::JSONB,
    ARRAY['/essential-oil-diffuser-aromatherapy.jpg'],
    true
  ),

  -- HANDMADE BAGS
  (
    'Wireless Earbuds Pro',
    'wireless-earbuds-pro',
    'Premium noise-cancelling earbuds with 48-hour battery life and premium sound quality.',
    279.99,
    bags_id,
    25,
    4.7,
    412,
    'Sale',
    ARRAY['One Size'],
    '[{"name": "Black", "hex": "#000000"}, {"name": "White", "hex": "#FFFFFF"}, {"name": "Sage", "hex": "#9CAF88"}]'::JSONB,
    '{"noiseCancellation": "Active (40dB)", "batteryLife": "48 hours with case", "connectivity": "Bluetooth 5.3", "warranty": "2 years"}'::JSONB,
    ARRAY['/premium-wireless-earbuds.jpg'],
    true
  ),
  (
    'Smart Home Hub',
    'smart-home-hub',
    'Central smart home control device with voice activation and intuitive interface.',
    299.99,
    bags_id,
    16,
    4.6,
    289,
    NULL,
    ARRAY['Standard'],
    '[{"name": "White", "hex": "#FFFFFF"}, {"name": "Black", "hex": "#000000"}]'::JSONB,
    '{"compatibility": "All major smart devices", "connectivity": "WiFi 6 & Bluetooth 5.3", "voiceControl": "Multiple language support", "storage": "Cloud-based"}'::JSONB,
    ARRAY['/smart-home-hub.png'],
    true
  ),
  (
    'Wireless Charger Pad',
    'wireless-charger-pad',
    'Fast wireless charging pad compatible with all Qi-enabled devices.',
    44.99,
    bags_id,
    48,
    4.7,
    234,
    NULL,
    ARRAY['Standard'],
    '[{"name": "White", "hex": "#FFFFFF"}, {"name": "Black", "hex": "#000000"}]'::JSONB,
    '{"compatibility": "All Qi-enabled devices", "chargingPower": "15W fast charging", "cableLength": "4 feet", "indicator": "LED light"}'::JSONB,
    ARRAY['/wireless-charging-pad-tech.jpg'],
    true
  ),

  -- BRACELETS
  (
    'Organic Cotton T-Shirt',
    'organic-cotton-tshirt',
    'Sustainably sourced organic cotton t-shirt, perfect for everyday wear.',
    59.99,
    bracelets_id,
    45,
    4.6,
    89,
    NULL,
    ARRAY['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    '[{"name": "Cream", "hex": "#FFFDD0"}, {"name": "Charcoal", "hex": "#36454F"}, {"name": "Sage", "hex": "#9CAF88"}]'::JSONB,
    '{"material": "100% organic cotton", "care": "Machine wash cold", "fit": "Relaxed", "weight": "160 gsm"}'::JSONB,
    ARRAY['/organic-cotton-tshirt-sustainable.jpg'],
    true
  ),
  (
    'Luxury Skincare Set',
    'luxury-skincare-set',
    'Complete skincare collection with natural ingredients and dermatologist tested.',
    189.99,
    bracelets_id,
    22,
    4.9,
    201,
    'Limited',
    ARRAY['Standard Set'],
    '[{"name": "Natural", "hex": "#F5E6D3"}]'::JSONB,
    '{"contents": "4 products (cleanser, toner, serum, moisturizer)", "skinType": "All skin types", "ingredients": "Natural & organic", "crueltyFree": "Yes"}'::JSONB,
    ARRAY['/luxury-skincare-products-premium.jpg'],
    true
  ),
  (
    'Premium Notebook',
    'premium-notebook',
    'Handbound notebook with Italian leather cover and quality paper.',
    34.99,
    bracelets_id,
    38,
    4.7,
    73,
    NULL,
    ARRAY['A5', 'A4'],
    '[{"name": "Black", "hex": "#000000"}, {"name": "Tan", "hex": "#D2B48C"}, {"name": "Forest", "hex": "#228B22"}]'::JSONB,
    '{"pages": "240 pages", "paperWeight": "120 gsm", "cover": "Italian leather", "binding": "Lay-flat binding"}'::JSONB,
    ARRAY['/premium-leather-notebook-journal.jpg'],
    true
  ),
  (
    'Premium Yoga Mat',
    'premium-yoga-mat',
    'Non-slip natural rubber yoga mat with alignment markers.',
    89.99,
    bracelets_id,
    31,
    4.8,
    198,
    NULL,
    ARRAY['Standard'],
    '[{"name": "Sage", "hex": "#9CAF88"}, {"name": "Charcoal", "hex": "#36454F"}, {"name": "Navy", "hex": "#000080"}]'::JSONB,
    '{"material": "100% natural rubber", "thickness": "5mm", "dimensions": "183 x 61 cm", "sticky": "Yes, non-slip surface"}'::JSONB,
    ARRAY['/premium-yoga-mat-eco-friendly.jpg'],
    true
  )

  ON CONFLICT (slug) DO NOTHING;
END $$;

-- ============================================
-- STORE SETTINGS
-- ============================================
INSERT INTO store_settings (key, value) VALUES
  ('store_info', '{"name": "Artefact", "email": "contact@artefact.com", "phone": "+1 (555) 123-4567"}'::JSONB),
  ('shipping', '{"free_threshold": 100, "standard_rate": 10}'::JSONB),
  ('tax', '{"rate": 0.08}'::JSONB)
ON CONFLICT (key) DO NOTHING;

-- ============================================
-- SAMPLE COUPON
-- ============================================
INSERT INTO coupons (code, discount_type, discount_value, min_order_amount, is_active) VALUES
  ('WELCOME10', 'percentage', 10, 50, true),
  ('SAVE20', 'fixed', 20, 100, true)
ON CONFLICT (code) DO NOTHING;
