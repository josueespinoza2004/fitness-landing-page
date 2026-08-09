import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { I18nProvider } from "@/lib/i18n"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/scroll-to-top"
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
  openGraph: {
    title: "NØIRVAEL - Forged in Silence",
    description: "Premium lifestyle brand built for those who choose discipline over comfort. Different roots. One legacy.",
    siteName: "NØIRVAEL",
    images: [
      {
        url: "/NOIRVAEL/NOIRVAEL6.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NØIRVAEL - Forged in Silence",
    description: "Premium lifestyle brand built for those who choose discipline over comfort. Different roots. One legacy.",
    images: ["/NOIRVAEL/NOIRVAEL6.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <Suspense fallback={<div>Loading...</div>}>
            <I18nProvider>
              {children}
              <ScrollToTop />
            </I18nProvider>
            <Analytics />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
}
