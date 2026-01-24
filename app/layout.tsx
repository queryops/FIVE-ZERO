import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-sans",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "FIVE ZERO | El Hype de la Sabana",
  description:
    "Sneakers originales, streetwear exclusivo y tecnología Apple. De Zipaquirá para todo Colombia. 100% original o te devolvemos tu dinero.",
  generator: "v0.app",
  keywords: ["Nike Jordan", "Supreme", "Stussy", "iPhone", "streetwear", "Zipaquirá", "sneakers originales"],
  icons: {
    icon: [
      {
        url: "/FIVE-ZERO/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/FIVE-ZERO/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/FIVE-ZERO/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/FIVE-ZERO/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} ${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
