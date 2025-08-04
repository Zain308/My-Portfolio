import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "M. Zain ul Abideen - Full-Stack Developer & AI Specialist",
  description:
    "Portfolio of M. Zain ul Abideen - Full-Stack Developer specializing in MERN stack, AI integration, and Data Science. Real-time messaging system with Firebase integration.",
  keywords:
    "Full-Stack Developer, MERN Stack, React, Node.js, MongoDB, Data Science, AI Integration, Firebase, Portfolio, Zain ul Abideen",
  authors: [{ name: "M. Zain ul Abideen" }],
  creator: "M. Zain ul Abideen",
  openGraph: {
    title: "M. Zain ul Abideen - Full-Stack Developer & AI Specialist",
    description: "Portfolio showcasing full-stack development projects, AI integration, and real-time messaging system",
    url: "https://zain.dev",
    siteName: "Zain.dev",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "M. Zain ul Abideen - Full-Stack Developer & AI Specialist",
    description: "Portfolio showcasing full-stack development projects, AI integration, and real-time messaging system",
  },
  generator: "v0.dev",
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-900 text-white`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
