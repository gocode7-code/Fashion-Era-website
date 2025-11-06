"use server"

import { stripe } from "@/lib/stripe"
import { createClient } from "@/lib/supabase/server"

interface LineItem {
  name: string
  description: string
  price_in_cents: number
  quantity: number
}

export async function createCheckoutSession(lineItems: LineItem[]) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error("User must be authenticated to checkout")
  }

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      redirect_on_completion: "never",
      line_items: lineItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
            description: item.description,
          },
          unit_amount: item.price_in_cents,
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      customer_email: user.email,
    })

    return {
      clientSecret: session.client_secret,
      sessionId: session.id,
    }
  } catch (error) {
    console.error("Error creating checkout session:", error)
    throw error
  }
}

export async function getCheckoutSessionStatus(sessionId: string) {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    return {
      status: session.payment_status,
      paymentStatus: session.payment_status,
    }
  } catch (error) {
    console.error("Error retrieving checkout session:", error)
    throw error
  }
}
