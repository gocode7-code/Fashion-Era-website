import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckCircle } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />

          <h1 className="text-2xl font-bold mb-4">Check Your Email</h1>

          <p className="text-muted-foreground mb-8">
            We've sent you a verification email. Please click the link in the email to confirm your account and start
            shopping.
          </p>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Didn't receive an email? Check your spam folder or try signing up again.
            </p>

            <div className="flex flex-col gap-3">
              <Link href="/" className="btn-primary">
                Return to Home
              </Link>
              <Link href="/products" className="btn-secondary">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
