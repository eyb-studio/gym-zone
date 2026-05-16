import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Gym Zone Fitness — Al Sajaa, Sharjah",
  description:
    "Sharjah's friendliest gym in Al Sajaa. Personal training, kickboxing, cycling, and nutrition coaching — modern equipment, expert coaches, no ego.",
  icons: {
    icon: "/gym-zone-logo.jpg",
    apple: "/gym-zone-logo.jpg",
  },
  openGraph: {
    title: "Gym Zone Fitness — Al Sajaa, Sharjah",
    description:
      "Personal training, kickboxing, cycling, and nutrition coaching in Al Sajaa, Sharjah.",
    type: "website",
    images: ["/gym-zone-logo.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased dark", fontMono.variable, "font-sans", inter.variable)}
    >
      <body>
        <ThemeProvider defaultTheme="dark" forcedTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
