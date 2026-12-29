import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", variable: "--font-instrument-serif" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-jetbrains-mono" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-plus-jakarta" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-space-grotesk" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://clutchscale.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ClutchScale — 3D Web Engineering & AI Automation Agency",
    template: "%s | ClutchScale",
  },
  description:
    "Engineered to lock in scale. Flagship 3D websites, full-stack web apps, autonomous AI voice agents, and HighLevel CRM systems for North American businesses.",
  keywords: [
    "3D web design agency",
    "AI automation agency",
    "AI voice agents",
    "HighLevel CRM systems",
    "Next.js web apps",
    "ClutchScale",
    "Vancouver web agency",
  ],
  authors: [{ name: "ClutchScale (1532516 B.C. LTD.)" }],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: "ClutchScale",
    title: "ClutchScale — Engineered to lock in scale.",
    description:
      "Flagship 3D websites, full-stack web apps, AI voice agents, and HighLevel CRM revenue systems built for North American companies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ClutchScale — Engineered to lock in scale.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClutchScale — Engineered to lock in scale.",
    description:
      "3D flagship websites, full-stack apps, AI voice agents, and HighLevel CRM systems.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#050708",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${jetbrainsMono.variable} ${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-obsidian font-sans text-chalk antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
