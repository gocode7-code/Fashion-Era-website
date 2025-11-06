import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default async function ProtectedPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="luxury-heading mb-4">Welcome, {user.email}!</h1>
          <p className="text-muted-foreground mb-6">
            You are now viewing a protected page. Only authenticated users can see this.
          </p>
          <Link href="/products" className="btn-primary">
            Browse Products
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
