import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "Rose Educational Trust - Empowering Through Education Since 2010",
  description:
    "Rose Educational Trust is a registered Public Charitable Trust providing education, scholarships, and social welfare services across Tamil Nadu, India. Document No. 1646/2010.",
  keywords: ["Rose Educational Trust", "education", "charity", "scholarships", "Tamil Nadu", "India", "non-profit", "public charitable trust", "Aruppukottai"],
  authors: [{ name: "Rose Educational Trust" }],
  creator: "Rose Educational Trust",
  publisher: "Rose Educational Trust",
  robots: "index, follow",
  openGraph: {
    title: "Rose Educational Trust - Empowering Through Education",
    description: "Registered Public Charitable Trust providing education and welfare services in Tamil Nadu since 2010",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/images/logo/rose-square.png",
    shortcut: "/images/logo/rose-square.png",
    apple: "/images/logo/rose-square.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/logo/rose-square.png" />
      </head>
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        <WhatsAppFloat />
        <Analytics />
      </body>
    </html>
  )
}
