"use client"

import type React from "react"

import { useState } from "react"
import { ZoomIn } from "lucide-react"

interface ProductImageGalleryProps {
  image: string
  name: string
}

export function ProductImageGallery({ image, name }: ProductImageGalleryProps) {
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPosition({ x, y })
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div
        className="relative h-96 md:h-[500px] lg:h-[550px] xl:h-[600px] bg-muted rounded-lg overflow-hidden border border-border group cursor-zoom-in"
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isZoomed ? "scale-150" : "scale-100"
          }`}
          style={
            isZoomed
              ? {
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }
              : {}
          }
        />
        <div className="absolute bottom-4 right-4 bg-foreground/80 text-background rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-5 h-5" />
        </div>
      </div>

      {/* Image Info */}
      <p className="text-xs text-muted-foreground text-center">
        Hover to zoom • Move to explore • {isZoomed ? "Premium High-Quality Image" : "Click for details"}
      </p>
    </div>
  )
}
