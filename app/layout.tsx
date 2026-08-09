import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { I18nProvider } from "@/lib/i18n"
import "./globals.css"

export const metadata: Metadata = {
  title: "NØIRVAEL - Forged in Silence",
  description:
    "Ropa deportiva premium diseñada para quienes viven con propósito. Estilo, rendimiento y elegancia.",
  generator: "v0.app",
  icons: {
    icon: "/NOIRVAEL/NOIRVAEL6.png",
    apple: "/NOIRVAEL/NOIRVAEL6.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased overflow-x-hidden`}>
        <Suspense fallback={<div>Loading...</div>}>
          <I18nProvider>
            {children}
          </I18nProvider>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
