# Supabase Setup Guide

## Step 1: Run SQL Scripts (in order)

Go to **Supabase Dashboard > SQL Editor** and run these scripts in order:

### 1. Schema (Tables & Functions)
```
Run: schema.sql
```
This creates all tables, indexes, and trigger functions.

### 2. RLS Policies (Security)
```
Run: rls-policies.sql
```
This enables Row Level Security and creates access policies.

### 3. Storage Buckets
```
Run: storage.sql
```
This creates storage buckets for product and category images.

### 4. Seed Data
```
Run: seed.sql
```
This inserts initial categories, products, coupons, and settings.

---

## Step 2: Authentication Settings

Go to **Authentication > Providers**:

1. **Email** (already enabled)
   - Disable "Confirm email" for testing (optional)

2. **Google OAuth** (optional)
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create OAuth 2.0 credentials
   - Add Supabase callback URL: `https://oqycihosbgqvffkigrdp.supabase.co/auth/v1/callback`
   - Copy Client ID and Secret to Supabase

---

## Step 3: URL Configuration

Go to **Authentication > URL Configuration**:

- **Site URL**: `http://localhost:3000` (for development)
- **Redirect URLs**:
  - `http://localhost:3000/**`
  - `https://your-production-domain.com/**`

---

## Step 4: Create First Admin User

1. Register a new account at `/register`
2. Run this SQL to make yourself admin:

```sql
UPDATE users
SET role = 'admin'
WHERE email = 'your-email@example.com';
```

---

## Database Tables Overview

| Table | Description |
|-------|-------------|
| `users` | User profiles (extends auth.users) |
| `categories` | Product categories (4 default) |
| `products` | All products (16 seeded) |
| `orders` | Customer orders |
| `order_items` | Items in each order |
| `coupons` | Discount coupons |
| `wishlist` | User wishlists |
| `cart_items` | Server-side cart (optional) |
| `store_settings` | Store configuration |

---

## Storage Buckets

| Bucket | Purpose |
|--------|---------|
| `products` | Product images |
| `categories` | Category images |

---

## API Keys

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://oqycihosbgqvffkigrdp.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Testing Queries

```sql
-- Check all tables
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';

-- View categories
SELECT * FROM categories;

-- View products with category
SELECT p.*, c.name as category_name
FROM products p
LEFT JOIN categories c ON p.category_id = c.id;

-- View users
SELECT * FROM users;
```
