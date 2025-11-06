import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Fashion-Era - Premium Handmade Bracelets",
  description: "Discover exquisite handmade bracelets crafted with premium materials. Each piece is a work of art.",
  generator: "Wev-dev",
  icon: "/logo.png",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
      <header className="flex items-center p-4">
      <img
         src="/logo.png"
         alt="Fashion-Era 
         logo"
         className="h-10 w-auto mr-3"/>
         <h1 className="text-xl font-semibold">Fashion-Era</h1>
         </header>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
