export interface Product {
  id: number | string
  name: string
  category: string
  price: number
  image: string
  thumbnail?: string
  description: string
  rating: number
  reviews: number
  stock: number
  badge?: "New" | "Sale" | "Limited"
  sizes?: string[]
  colors?: { name: string; hex: string }[]
  specifications?: Record<string, string>
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Leather Wallet",
    category: "wallets",
    price: 349.99,
    image: "/premium-leather-wallet.webp",
    description:
      "Handcrafted leather wallet with traditional textile pattern, featuring geometric designs and premium leather trim.",
    rating: 4.8,
    reviews: 128,
    stock: 12,
    badge: "New",
    sizes: ["One Size"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Traditional Pattern", hex: "#8B4513" },
    ],
    specifications: {
      material: "Genuine leather with traditional textile",
      dimensions: '7" x 4" x 1"',
      weight: "0.3 lbs",
      lining: "Textile pattern",
    },
  },
  {
    id: 2,
    name: "Minimalist Watch",
    category: "caps",
    price: 199.99,
    image: "/minimalist-watch-elegant-design.jpg",
    description: "Sleek watch with clean design, genuine leather strap, and precision movement.",
    rating: 4.9,
    reviews: 256,
    stock: 18,
    badge: "Popular",
    sizes: ["Standard"],
    colors: [
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Gold", hex: "#FFD700" },
      { name: "Rose Gold", hex: "#B76E79" },
    ],
    specifications: {
      caseMaterial: "Stainless steel",
      strapMaterial: "Genuine leather",
      waterResistance: "30m",
      batteryLife: "4 years",
    },
  },
  {
    id: 3,
    name: "Wireless Earbuds Pro",
    category: "handmade-bags",
    price: 279.99,
    image: "/premium-wireless-earbuds.jpg",
    description: "Premium noise-cancelling earbuds with 48-hour battery life and premium sound quality.",
    rating: 4.7,
    reviews: 412,
    stock: 25,
    badge: "Sale",
    sizes: ["One Size"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Sage", hex: "#9CAF88" },
    ],
    specifications: {
      noiseCancellation: "Active (40dB)",
      batteryLife: "48 hours with case",
      connectivity: "Bluetooth 5.3",
      warranty: "2 years",
    },
  },
  {
    id: 4,
    name: "Organic Cotton T-Shirt",
    category: "bracelets",
    price: 59.99,
    image: "/organic-cotton-tshirt-sustainable.jpg",
    description: "Sustainably sourced organic cotton t-shirt, perfect for everyday wear.",
    rating: 4.6,
    reviews: 89,
    stock: 45,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Cream", hex: "#FFFDD0" },
      { name: "Charcoal", hex: "#36454F" },
      { name: "Sage", hex: "#9CAF88" },
    ],
    specifications: {
      material: "100% organic cotton",
      care: "Machine wash cold",
      fit: "Relaxed",
      weight: "160 gsm",
    },
  },
  {
    id: 5,
    name: "Artisan Coffee Maker",
    category: "caps",
    price: 124.99,
    image: "/artisan-coffee-maker-design.jpg",
    description: "Handcrafted pour-over coffee maker with ceramic and walnut accents.",
    rating: 4.8,
    reviews: 167,
    stock: 14,
    badge: "New",
    sizes: ["12 oz capacity", "20 oz capacity"],
    colors: [{ name: "Natural Wood", hex: "#8B7355" }],
    specifications: {
      capacity: "12 oz / 20 oz",
      material: "Ceramic & Walnut",
      brewer: "Pour-over",
      maintenance: "Hand wash",
    },
  },
  {
    id: 6,
    name: "Luxury Skincare Set",
    category: "bracelets",
    price: 189.99,
    image: "/luxury-skincare-products-premium.jpg",
    description: "Complete skincare collection with natural ingredients and dermatologist tested.",
    rating: 4.9,
    reviews: 201,
    stock: 22,
    badge: "Limited",
    sizes: ["Standard Set"],
    colors: [{ name: "Natural", hex: "#F5E6D3" }],
    specifications: {
      contents: "4 products (cleanser, toner, serum, moisturizer)",
      skinType: "All skin types",
      ingredients: "Natural & organic",
      crueltyFree: "Yes",
    },
  },
  {
    id: 7,
    name: "Premium Notebook",
    category: "bracelets",
    price: 34.99,
    image: "/premium-leather-notebook-journal.jpg",
    description: "Handbound notebook with Italian leather cover and quality paper.",
    rating: 4.7,
    reviews: 73,
    stock: 38,
    sizes: ["A5", "A4"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Tan", hex: "#D2B48C" },
      { name: "Forest", hex: "#228B22" },
    ],
    specifications: {
      pages: "240 pages",
      paperWeight: "120 gsm",
      cover: "Italian leather",
      binding: "Lay-flat binding",
    },
  },
  {
    id: 8,
    name: "Smart Home Hub",
    category: "handmade-bags",
    price: 299.99,
    image: "/smart-home-hub.png",
    description: "Central smart home control device with voice activation and intuitive interface.",
    rating: 4.6,
    reviews: 289,
    stock: 16,
    sizes: ["Standard"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
    ],
    specifications: {
      compatibility: "All major smart devices",
      connectivity: "WiFi 6 & Bluetooth 5.3",
      voiceControl: "Multiple language support",
      storage: "Cloud-based",
    },
  },
  {
    id: 9,
    name: "Sustainable Water Bottle",
    category: "caps",
    price: 49.99,
    image: "/eco-friendly-water-bottle.png",
    description: "Insulated stainless steel water bottle with eco-friendly design.",
    rating: 4.8,
    reviews: 156,
    stock: 52,
    sizes: ["500ml", "750ml", "1L"],
    colors: [
      { name: "Sage", hex: "#9CAF88" },
      { name: "Navy", hex: "#000080" },
      { name: "Cream", hex: "#FFFDD0" },
    ],
    specifications: {
      material: "Stainless steel",
      insulation: "Double-wall vacuum",
      capacity: "500ml / 750ml / 1L",
      temperature: "Keeps cold for 24 hours",
    },
  },
  {
    id: 10,
    name: "Designer Sunglasses",
    category: "caps",
    price: 199.99,
    image: "/designer-sunglasses-premium-style.jpg",
    description: "UV-protected designer sunglasses with scratch-resistant lenses.",
    rating: 4.7,
    reviews: 134,
    stock: 19,
    badge: "Sale",
    sizes: ["One Size"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Tortoise", hex: "#CD7F32" },
    ],
    specifications: {
      lensType: "Polarized UV400",
      frameStyle: "Oversized",
      material: "Acetate",
      included: "Protective case & cleaning cloth",
    },
  },
  {
    id: 11,
    name: "Premium Yoga Mat",
    category: "bracelets",
    price: 89.99,
    image: "/premium-yoga-mat-eco-friendly.jpg",
    description: "Non-slip natural rubber yoga mat with alignment markers.",
    rating: 4.8,
    reviews: 198,
    stock: 31,
    sizes: ["Standard"],
    colors: [
      { name: "Sage", hex: "#9CAF88" },
      { name: "Charcoal", hex: "#36454F" },
      { name: "Navy", hex: "#000080" },
    ],
    specifications: {
      material: "100% natural rubber",
      thickness: "5mm",
      dimensions: "183 x 61 cm",
      sticky: "Yes, non-slip surface",
    },
  },
  {
    id: 12,
    name: "Luxury Bedding Set",
    category: "wallets",
    price: 349.99,
    image: "/luxury-cotton-bedding-set.jpg",
    description: "Egyptian cotton bedding set with premium thread count.",
    rating: 4.9,
    reviews: 267,
    stock: 11,
    badge: "Limited",
    sizes: ["Twin", "Full", "Queen", "King"],
    colors: [
      { name: "Ivory", hex: "#FFFFF0" },
      { name: "Sage", hex: "#9CAF88" },
      { name: "Charcoal", hex: "#36454F" },
    ],
    specifications: {
      material: "Egyptian cotton",
      threadCount: "1000 TC",
      includes: "Duvet cover, sheets, pillowcases",
      care: "Machine wash warm",
    },
  },
  {
    id: 13,
    name: "Vintage Desk Lamp",
    category: "wallets",
    price: 129.99,
    image: "/vintage-desk-lamp-design.jpg",
    description: "Mid-century modern desk lamp with adjustable arm and LED bulb.",
    rating: 4.6,
    reviews: 92,
    stock: 8,
    badge: "New",
    sizes: ["One Size"],
    colors: [
      { name: "Brass", hex: "#B8860B" },
      { name: "Black", hex: "#000000" },
    ],
    specifications: {
      style: "Mid-century modern",
      height: 'Adjustable 20-28"',
      base: "Cast iron",
      bulb: "LED included",
    },
  },
  {
    id: 14,
    name: "Wireless Charger Pad",
    category: "handmade-bags",
    price: 44.99,
    image: "/wireless-charging-pad-tech.jpg",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    rating: 4.7,
    reviews: 234,
    stock: 48,
    sizes: ["Standard"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
    ],
    specifications: {
      compatibility: "All Qi-enabled devices",
      chargingPower: "15W fast charging",
      cableLength: "4 feet",
      indicator: "LED light",
    },
  },
  {
    id: 15,
    name: "Essential Oil Diffuser",
    category: "caps",
    price: 74.99,
    image: "/essential-oil-diffuser-aromatherapy.jpg",
    description: "Ultrasonic essential oil diffuser with ambient lighting.",
    rating: 4.8,
    reviews: 178,
    stock: 27,
    sizes: ["Standard"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Wood", hex: "#8B7355" },
    ],
    specifications: {
      capacity: "300ml",
      runtimePerFill: "10 hours",
      diffusionModes: "2 modes",
      lighting: "7-color ambient light",
    },
  },
  {
    id: 16,
    name: "Artisan Candle Set",
    category: "wallets",
    price: 84.99,
    image: "/luxury-scented-candle-set.jpg",
    description: "Hand-poured soy candles with natural fragrances.",
    rating: 4.9,
    reviews: 209,
    stock: 19,
    badge: "Popular",
    sizes: ["4-piece set", "6-piece set"],
    colors: [{ name: "Assorted", hex: "#F5E6D3" }],
    specifications: {
      wax: "100% soy wax",
      burnTime: "40 hours per candle",
      fragrances: "Natural essential oils",
      container: "Reusable glass jars",
    },
  },
]

export const categories = [
  { id: "all", name: "All Products", count: products.length },
  { id: "handmade-bags", name: "Handmade Bags", count: products.filter((p) => p.category === "handmade-bags").length },
  { id: "caps", name: "Caps", count: products.filter((p) => p.category === "caps").length },
  { id: "bracelets", name: "Bracelets", count: products.filter((p) => p.category === "bracelets").length },
  { id: "wallets", name: "Wallets", count: products.filter((p) => p.category === "wallets").length },
]

export interface CartItem extends Product {
  cartQuantity: number
  selectedSize?: string
  selectedColor?: string
}

export interface Order {
  id: string
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: "pending" | "confirmed" | "shipped" | "delivered"
  createdAt: string
}
