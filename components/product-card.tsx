"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

interface ProductCardProps {
  id: string
  name: string
  description: string
  price: number
  image: string
  material: string
}

export function ProductCard({ id, name, description, price, image, material }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      quantity: 1,
      image,
      material,
    })
  }

  return (
    <div className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <Link href={`/products/${id}`}>
        <div className="relative w-full h-64 bg-muted overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4 flex flex-col h-full">
        <Link href={`/products/${id}`}>
          <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">{name}</h3>
        </Link>

        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{material}</p>

        <p className="text-sm text-muted-foreground mt-2 line-clamp-2 flex-grow">{description}</p>

        {/* Price & Button */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-primary">${(price / 100).toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-md transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
