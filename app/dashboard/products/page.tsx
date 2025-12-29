"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Plus, Search, Edit2, Trash2, X, Package, Upload, ChevronLeft, ChevronRight } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/hooks"

interface Category {
  id: string
  name: string
  slug: string
}

interface Product {
  id: string
  name: string
  slug: string
  price: number
  sale_price: number | null
  description: string
  images: string[]
  category_id: string
  stock: number
  is_active: boolean
  badge: string | null
  categories?: Category
}

const ITEMS_PER_PAGE = 10

export default function ProductsPage() {
  const { user } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    sale_price: "",
    description: "",
    image: "",
    category_id: "",
    stock: "",
    is_active: true,
    badge: "",
  })
  const [saveError, setSaveError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [pageLoading, setPageLoading] = useState(false)

  const isAdmin = user?.role === "admin"
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)

  useEffect(() => {
    fetchData()
  }, [currentPage])

  const fetchData = async () => {
    setPageLoading(true)
    try {
      // Calculate pagination range
      const from = (currentPage - 1) * ITEMS_PER_PAGE
      const to = from + ITEMS_PER_PAGE - 1

      // Fetch count, categories and paginated products ALL in parallel
      const [countResult, categoriesResult, productsResult] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("categories").select("id, name, slug").order("sort_order"),
        supabase
          .from("products")
          .select("*, categories(id, name, slug)")
          .order("created_at", { ascending: false })
          .range(from, to)
      ])

      setTotalCount(countResult.count || 0)

      if (categoriesResult.error) {
        console.error("Categories fetch error:", categoriesResult.error)
      }
      if (productsResult.error) {
        console.error("Products fetch error:", productsResult.error)
      }

      if (categoriesResult.data) {
        setCategories(categoriesResult.data)
      }
      if (productsResult.data) {
        setProducts(productsResult.data as Product[])
      }
    } catch (error) {
      console.error("Fetch error:", error)
    } finally {
      setLoading(false)
      setPageLoading(false)
    }
  }

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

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

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setSaveError("Please select an image file")
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setSaveError("Image size must be less than 5MB")
      return
    }

    setUploading(true)
    setSaveError(null)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Upload to Supabase Storage
    const fileExt = file.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
    const filePath = `products/${fileName}`

    const { data, error } = await supabase.storage
      .from("images")
      .upload(filePath, file)

    if (error) {
      console.error("Upload error:", error)
      setSaveError(`Upload failed: ${error.message}`)
      setUploading(false)
      return
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from("images")
      .getPublicUrl(filePath)

    setFormData({ ...formData, image: urlData.publicUrl })
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaveError(null)
    setSaving(true)

    const productData = {
      name: formData.name,
      slug: generateSlug(formData.name),
      price: parseFloat(formData.price),
      sale_price: formData.sale_price ? parseFloat(formData.sale_price) : null,
      description: formData.description,
      images: formData.image ? [formData.image] : [],
      category_id: formData.category_id || null,
      stock: parseInt(formData.stock) || 0,
      is_active: formData.is_active,
      badge: formData.badge || null,
    }

    if (editingProduct) {
      // Update existing product
      const { error } = await supabase
        .from("products")
        .update(productData)
        .eq("id", editingProduct.id)

      if (error) {
        console.error("Update error:", error)
        setSaveError(error.message)
        setSaving(false)
        return
      }
      // Refetch to get updated data with category
      fetchData()
    } else {
      // Create new product
      const { data, error } = await supabase
        .from("products")
        .insert([productData])
        .select("*, categories(id, name, slug)")
        .single()

      if (error) {
        console.error("Insert error:", error)
        setSaveError(error.message)
        setSaving(false)
        return
      }

      if (data) {
        setProducts([data as Product, ...products])
      }
    }

    setSaving(false)
    closeModal()
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    const { error } = await supabase.from("products").delete().eq("id", id)

    if (!error) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  const toggleStatus = async (product: Product) => {
    const { error } = await supabase
      .from("products")
      .update({ is_active: !product.is_active })
      .eq("id", product.id)

    if (!error) {
      setProducts(products.map((p) =>
        p.id === product.id ? { ...p, is_active: !p.is_active } : p
      ))
    }
  }

  const openEditModal = (product: Product) => {
    setEditingProduct(product)
    setSaveError(null)
    setImagePreview(product.images?.[0] || null)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      sale_price: product.sale_price?.toString() || "",
      description: product.description || "",
      image: product.images?.[0] || "",
      category_id: product.category_id || "",
      stock: product.stock.toString(),
      is_active: product.is_active,
      badge: product.badge || "",
    })
    setShowModal(true)
  }

  const openAddModal = () => {
    setEditingProduct(null)
    setSaveError(null)
    setImagePreview(null)
    setFormData({
      name: "",
      price: "",
      sale_price: "",
      description: "",
      image: "",
      category_id: categories[0]?.id || "",
      stock: "100",
      is_active: true,
      badge: "",
    })
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProduct(null)
  }

  const filteredProducts = products.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.categories?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (!isAdmin) {
    return (
      <div className="text-center py-8 md:py-12">
        <Package className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
        <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">Access Denied</h2>
        <p className="text-sm text-muted-foreground">You need admin access to manage products.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 md:gap-4">
        <div>
          <h1 className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">Products</h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Manage your product catalog ({totalCount} products)</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 px-3 md:px-4 py-2 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4 md:w-5 md:h-5" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-md px-3 md:px-4 py-2 pl-9 md:pl-10 text-sm bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      </div>

      {/* Products Table */}
      {loading || pageLoading ? (
        <div className="flex flex-col items-center justify-center py-8 md:py-12">
          <div className="w-6 h-6 md:w-8 md:h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-muted-foreground mt-3">Loading products...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-8 md:py-12 bg-card border border-border rounded-lg">
          <Package className="w-10 h-10 md:w-12 md:h-12 text-muted-foreground mx-auto mb-3 md:mb-4" />
          <h3 className="text-base md:text-lg font-medium text-foreground mb-1 md:mb-2">No products found</h3>
          <p className="text-sm text-muted-foreground mb-3 md:mb-4">
            {searchQuery ? "Try a different search term" : "Add your first product to get started"}
          </p>
          {!searchQuery && (
            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-2 px-3 md:px-4 py-2 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors"
            >
              <Plus className="w-4 h-4 md:w-5 md:h-5" />
              Add Product
            </button>
          )}
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Product</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hidden md:table-cell">Category</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Price</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground hidden sm:table-cell">Stock</th>
                  <th className="text-left px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-right px-3 md:px-4 lg:px-6 py-2.5 md:py-3 text-xs md:text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                          {product.images?.[0] ? (
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs md:text-sm font-medium text-foreground truncate max-w-[120px] md:max-w-[200px]">{product.name}</p>
                          {product.badge && (
                            <span className="text-[10px] md:text-xs px-1 md:px-1.5 py-0.5 bg-accent/10 text-accent rounded">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 hidden md:table-cell">
                      <span className="px-1.5 md:px-2 py-0.5 md:py-1 bg-muted text-muted-foreground text-[10px] md:text-xs font-medium rounded">
                        {product.categories?.name || "Uncategorized"}
                      </span>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <div>
                        <span className="text-xs md:text-sm text-foreground font-medium">PKR {product.price}</span>
                        {product.sale_price && (
                          <span className="ml-1 md:ml-2 text-[10px] md:text-sm text-green-500">PKR {product.sale_price}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 hidden sm:table-cell">
                      <span className={`text-xs md:text-sm ${product.stock < 10 ? "text-red-500" : "text-foreground"}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <button
                        onClick={() => toggleStatus(product)}
                        className={`px-1.5 md:px-2 py-0.5 md:py-1 text-[10px] md:text-xs font-medium rounded cursor-pointer ${
                          product.is_active
                            ? "bg-green-500/10 text-green-500"
                            : "bg-yellow-500/10 text-yellow-500"
                        }`}
                      >
                        {product.is_active ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                      <div className="flex items-center justify-end gap-1 md:gap-2">
                        <button
                          onClick={() => openEditModal(product)}
                          className="p-1.5 md:p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-1.5 md:p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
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
                Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, totalCount)} of {totalCount} products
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

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 md:p-4">
          <div className="bg-card border border-border rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b border-border sticky top-0 bg-card z-10">
              <h2 className="text-sm md:text-lg font-semibold text-foreground">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                onClick={closeModal}
                className="p-1.5 md:p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-3 md:space-y-4">
              {saveError && (
                <div className="p-2.5 md:p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-xs md:text-sm">
                  Error: {saveError}
                </div>
              )}
              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="Enter product name"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                    Price (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                    Sale Price (PKR)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.sale_price}
                    onChange={(e) => setFormData({ ...formData, sale_price: e.target.value })}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                    Stock *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                  placeholder="Enter product description"
                />
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                  Product Image
                </label>

                {/* Image Preview */}
                {(imagePreview || formData.image) && (
                  <div className="mb-2 md:mb-3 relative w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden border border-border">
                    <Image
                      src={imagePreview || formData.image}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview(null)
                        setFormData({ ...formData, image: "" })
                        if (fileInputRef.current) fileInputRef.current.value = ""
                      }}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {/* Upload Button */}
                <div className="flex gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                        <span className="hidden sm:inline">Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Upload</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Or use URL */}
                <div className="mt-2 md:mt-3">
                  <p className="text-[10px] md:text-xs text-muted-foreground mb-1.5 md:mb-2">Or enter image URL:</p>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => {
                      setFormData({ ...formData, image: e.target.value })
                      setImagePreview(e.target.value || null)
                    }}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 md:gap-4">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                    Badge
                  </label>
                  <input
                    type="text"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                    placeholder="New, Sale, etc."
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-foreground mb-1.5 md:mb-2">
                    Status
                  </label>
                  <select
                    value={formData.is_active ? "active" : "inactive"}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.value === "active" })}
                    className="w-full px-3 md:px-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 md:gap-3 pt-3 md:pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="flex-1 px-3 md:px-4 py-2 text-sm border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-3 md:px-4 py-2 text-sm bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingProduct ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
