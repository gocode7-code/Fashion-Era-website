"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckCircle } from "lucide-react"

export default function OrderSuccessPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />

            <h1 className="luxury-heading mb-4">Order Confirmed!</h1>

            <p className="text-lg text-muted-foreground mb-8">
              Thank you for your purchase. We'll send you an email with order details and shipping information shortly.
            </p>

            <div className="bg-card border border-border rounded-lg p-6 mb-8 text-left">
              <h2 className="font-semibold mb-4">What's Next?</h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">1</span>
                  <span>Check your email for order confirmation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">2</span>
                  <span>We'll prepare your jewelry with care</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">3</span>
                  <span>Your order will ship within 2-3 business days</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">4</span>
                  <span>You'll receive tracking information via email</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products" className="btn-primary">
                Continue Shopping
              </Link>
              <Link href="/" className="btn-secondary">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
