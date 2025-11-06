"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useCart } from "@/hooks/use-cart"
import { createClient } from "@/lib/supabase/client"
import { createCheckoutSession } from "@/app/actions/checkout"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import Link from "next/link"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function CheckoutPage() {
  const router = useRouter()
  const { items, clearCart } = useCart()
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
          router.push("/auth/login")
          return
        }

        setUser(user)

        if (items.length === 0) {
          router.push("/cart")
          return
        }

        // Create checkout session
        const lineItems = items.map((item) => ({
          name: item.name,
          description: item.material || "Premium Handmade Jewelry",
          price_in_cents: item.price,
          quantity: item.quantity,
        }))

        const { clientSecret: secret } = await createCheckoutSession(lineItems)
        setClientSecret(secret)
      } catch (error) {
        console.error("Error:", error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [items])

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Loading checkout...</p>
        </main>
        <Footer />
      </>
    )
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-4">Please sign in to continue checkout</p>
            <Link href="/auth/login" className="btn-primary">
              Sign In
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (!clientSecret) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Preparing checkout...</p>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="luxury-heading mb-8">Checkout</h1>

          <div id="checkout" className="bg-card border border-border rounded-lg p-6">
            <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
              <EmbeddedCheckout
                onComplete={() => {
                  clearCart()
                  router.push("/order-success")
                }}
              />
            </EmbeddedCheckoutProvider>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
