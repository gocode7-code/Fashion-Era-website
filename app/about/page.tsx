import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-primary/10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="luxury-heading mb-6">About Fashion-Era</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Crafting timeless pieces that celebrate beauty, artistry, and the joy of self-expression
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Founded in 2025,Fashion-Era began with a simple vision: to create exquisite handcrafted bracelets
                  that celebrate the beauty of premium materials and timeless design.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Each piece is meticulously handcrafted by our skilled artisans using only the finest
                  materials—sterling silver, genuine gemstones, and ethically sourced precious metals.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe jewelry is more than decoration. It's a reflection of personality, a token of connection,
                  and a piece of art to be treasured for generations.
                </p>
              </div>

              <div className="relative h-96 rounded-lg overflow-hidden">
                <Image src="/artisan-jewelry-crafting-workshop.jpg" alt="Our Workshop" fill className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title mb-12">Our Values</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-3">Craftsmanship</h3>
                <p className="text-muted-foreground">
                  We dedicate ourselves to the highest standards of handmade quality, ensuring every piece is perfect.
                </p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-3">Sustainability</h3>
                <p className="text-muted-foreground">
                  We source materials responsibly and use eco-friendly practices in all our operations.
                </p>
              </div>

              <div className="border border-border rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-3">Innovation</h3>
                <p className="text-muted-foreground">
                  We balance tradition with contemporary design to create jewelry for every style.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title mb-12">Meet Our Pakistan</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {["Master Craftsperson", "Lead Designer"].map((role, i) => (
                <div key={i} className="text-center">
                  <div className="relative w-48 h-48 mx-auto mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={`/artisan-jewelry-maker-portrait-.jpg?height=200&width=200&query=artisan jewelry maker portrait ${i}`}
                      alt={role}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg">Sarah {i === 0 ? "Chen" : "Williams"}</h3>
                  <p className="text-primary text-sm">{role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-primary/5 border-t border-border">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">Experience the Difference</h2>
            <p className="text-muted-foreground mb-8">
              Every piece tells a story. Explore our collection and find the perfect bracelet to tell yours.
            </p>
            <Link href="/products" className="btn-primary">
              Shop Our Collection
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
