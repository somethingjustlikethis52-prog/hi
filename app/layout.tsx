import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Magic Birthday Videos — Personalized AI Birthday Messages for Kids",
  description: "Make their birthday magical! Personalized AI birthday videos with their name, age, and wishes - delivered in hours.",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  other: {
    "waffo-verify": "b69f880311aa49f24574e3d4986b5df7",
  },
};

function Footer() {
  return (
    <footer className="bg-purple-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 mb-4 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/pricing" className="hover:underline">Pricing</Link>
          <Link href="/contact" className="hover:underline">Contact Us</Link>
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link href="/refund" className="hover:underline">Refund Policy</Link>
          <Link href="/aup" className="hover:underline">AI Content Policy</Link>
          <Link href="/about" className="hover:underline">About Our AI</Link>
        </div>
        <div className="text-center text-sm mb-4">
          <p className="mb-2">Customer Service:</p>
          <a href="mailto:maviskwan714@gmail.com" className="hover:underline font-medium">
            📧 maviskwan714@gmail.com
          </a>
        </div>
        <p className="text-center text-sm">© 2026 Magic Birthday Videos. All rights reserved.</p>
        <p className="text-center text-xs mt-2 text-purple-200">Making birthdays magical! 🎂✨</p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<Footer /></body>
    </html>
  );
}
