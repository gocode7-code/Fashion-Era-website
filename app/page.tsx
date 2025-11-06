"use client"

import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Sparkles, Award, Truck } from "lucide-react"

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const { data } = await supabase.from("products").select("*").limit(4).order("created_at", { ascending: false })

        setFeaturedProducts(data || [])
      } catch (error) {
        console.error("Error fetching products:", error)
      }
    }

    fetchFeaturedProducts()
  }, [])

  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 to-primary/10 border-b border-border py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-6">
                  Fashion-Era Crafted Since 2025
                </span>

                <h1 className="luxury-heading mb-6 text-balance">Discover Timeless Beauty in Every Bracelet</h1>

                <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-lg">
                  Each bracelet is handcrafted with premium materials including sterling silver, genuine gemstones, and
                  gold plating. Experience luxury that tells a story.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/products" className="btn-primary px-8 py-3 text-center">
                    Shop Now
                  </Link>
                  <Link href="#featured" className="btn-secondary px-8 py-3 text-center">
                    View Collection
                  </Link>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative h-96 rounded-lg overflow-hidden">
                <Image
                  src="/luxury-jewelry-bracelets-display.jpg"
                  alt="Luxury Jewelry Collection"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Premium Materials</h3>
                <p className="text-sm text-muted-foreground">
                  Crafted with sterling silver, genuine gemstones, and ethically sourced materials
                </p>
              </div>

              <div className="text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Handcrafted Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Each piece is individually crafted with meticulous attention to detail
                </p>
              </div>

              <div className="text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Fast Shipping</h3>
                <p className="text-sm text-muted-foreground">Free worldwide shipping on all orders over $50</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section id="featured" className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title">Featured Collection</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore our most loved handmade bracelets, each piece a testament to our commitment to quality and
                beauty
              </p>
            </div>

            {featuredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    description={product.description}
                    price={product.price_in_cents}
                    image={product.image_url || "/placeholder.svg?height=300&width=300"}
                    material={product.material}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading products...</p>
              </div>
            )}

            <div className="text-center mt-12">
              <Link href="/products" className="btn-primary">
                View All Products
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-primary/5 border-y border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Fashion-Era Community</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter for exclusive designs, special offers, and jewelry inspiration
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-md bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="btn-primary px-6">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
