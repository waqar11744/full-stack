import type { Metadata } from "next"
import { supabase } from "@/lib/supabase"
import { generateProductSchema, generateBreadcrumbSchema } from "@/lib/schema"
import { JsonLd } from "@/components/json-ld"
import { ProductPageClient, ProductNotFound } from "@/components/product-page-client"
import type { Product } from "@/lib/products"

const BASE_URL = "https://artefact.com"

interface SupabaseProduct {
  id: string
  name: string
  slug: string
  price: number
  sale_price: number | null
  description: string
  images: string[]
  category_id: string
  stock: number
  rating: number
  reviews_count: number
  badge: string | null
  is_active: boolean
  categories?: {
    id: string
    name: string
    slug: string
  }
}

// Transform Supabase product to match the expected Product type
function transformProduct(p: SupabaseProduct): Product {
  return {
    id: p.id,
    name: p.name,
    category: p.categories?.slug || "",
    price: p.price,
    image: p.images?.[0] || "/placeholder.svg",
    description: p.description || "",
    rating: p.rating || 0,
    reviews: p.reviews_count || 0,
    stock: p.stock || 0,
    badge: p.badge as "New" | "Sale" | "Limited" | undefined,
  }
}

interface ProductPageProps {
  params: Promise<{ id: string }>
}

async function getProduct(id: string): Promise<SupabaseProduct | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*, categories(id, name, slug)")
    .eq("id", id)
    .eq("is_active", true)
    .single()

  if (error || !data) {
    return null
  }

  return data as SupabaseProduct
}

async function getRelatedProducts(categoryId: string, currentProductId: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*, categories(id, name, slug)")
    .eq("category_id", categoryId)
    .eq("is_active", true)
    .neq("id", currentProductId)
    .limit(4)

  if (error || !data) {
    return []
  }

  return data.map((p: SupabaseProduct) => transformProduct(p))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    }
  }

  const categoryName = product.categories?.name || "Products"

  return {
    title: `${product.name} - ${categoryName}`,
    description: `${product.description} Shop ${product.name} at Artefact. Rating: ${product.rating}/5 from ${product.reviews_count} reviews. PKR ${product.price}`,
    keywords: [
      product.name,
      product.categories?.slug || "",
      "premium",
      "handcrafted",
      "buy online",
      categoryName,
    ],
    openGraph: {
      title: `${product.name} | Artefact`,
      description: product.description,
      url: `${BASE_URL}/product/${product.id}`,
      type: "website",
      images: [
        {
          url: product.images?.[0] || "/placeholder.svg",
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Artefact`,
      description: product.description,
      images: [product.images?.[0] || "/placeholder.svg"],
    },
    alternates: {
      canonical: `${BASE_URL}/product/${product.id}`,
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const supabaseProduct = await getProduct(id)

  if (!supabaseProduct) {
    return <ProductNotFound />
  }

  const product = transformProduct(supabaseProduct)
  const relatedProducts = await getRelatedProducts(supabaseProduct.category_id, supabaseProduct.id)

  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: "Shop", url: "/shop" },
    { name: product.name, url: `/product/${product.id}` },
  ]

  return (
    <>
      <JsonLd data={generateProductSchema(product)} />
      <JsonLd data={generateBreadcrumbSchema(breadcrumbItems)} />
      <ProductPageClient product={product} relatedProducts={relatedProducts} />
    </>
  )
}
