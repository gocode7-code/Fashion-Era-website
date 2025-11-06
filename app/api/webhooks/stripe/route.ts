import { stripe } from "@/lib/stripe"
import { createClient } from "@/lib/supabase/server"
import { headers } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get("stripe-signature")

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 })
  }

  let event

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error("Webhook signature verification failed:", err)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  const supabase = await createClient()

  try {
    switch (event.type) {
      case "checkout.session.completed":
        const session = event.data.object
        console.log("[v0] Processing completed checkout session:", session.id)

        // Update order status to paid
        const { error: updateError } = await supabase
          .from("orders")
          .update({ status: "paid" })
          .eq("stripe_session_id", session.id)

        if (updateError) {
          console.error("[v0] Error updating order:", updateError)
          return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
        }

        console.log("[v0] Order updated successfully for session:", session.id)
        break

      case "charge.refunded":
        const charge = event.data.object
        console.log("[v0] Processing refund for charge:", charge.id)

        // Update order status to refunded
        const { error: refundError } = await supabase
          .from("orders")
          .update({ status: "refunded" })
          .eq("stripe_session_id", charge.payment_intent)

        if (refundError) {
          console.error("[v0] Error updating refund:", refundError)
          return NextResponse.json({ error: "Failed to process refund" }, { status: 500 })
        }

        console.log("[v0] Refund processed successfully")
        break

      default:
        console.log(`[v0] Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Webhook processing error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
