import type React from "react"
import type { Metadata } from "next"
import { Suspense } from "react"
import { Cormorant_Garamond, Manrope } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import ScrollHandler from "@/components/scroll-handler"

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" })
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" })

export const metadata: Metadata = {
  title: "Uranus International Education | Premier Study Abroad Consultancy in Nepal",
  description:
    "Educational consultancy in Nepal helping students apply to top universities in UK, USA, Canada, Germany, and Australia with focus on applied and industry-relevant courses.",
  keywords:
    "study abroad, education consultancy, Nepal, UK, USA, Canada, Germany, Australia, visa support, university application",
    }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased text-navy-900 bg-[#fbfaf7]`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col relative">
            <Suspense fallback={null}>
              <ScrollHandler />
            </Suspense>
            <Navbar />
            <main className="flex-1 pt-24">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
