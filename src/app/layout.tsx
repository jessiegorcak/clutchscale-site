import { CinematicPolishLayer } from "@/components/CinematicPolishLayer";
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
    default: "ClutchScale — We Come In Clutch. 3D Web & AI Studio",
    template: "%s | ClutchScale",
  },
  description:
    "We come in clutch. We get it all done. Cinema-grade 3D flagship websites, custom apps, 24/7 AI voice agents, and automated revenue pipelines for North American brands.",
  keywords: [
    "3D web design agency",
    "AI automation agency",
    "AI voice agents",
    "ClutchScale",
    "HighLevel CRM systems",
    "Vancouver web agency",
  ],
  authors: [{ name: "ClutchScale (1532516 B.C. LTD.)" }],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: "ClutchScale",
    title: "ClutchScale — We come in clutch.",
    description:
      "Cinema-grade 3D flagship websites, custom apps, 24/7 AI voice agents, and automated revenue pipelines built under one roof.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ClutchScale — We come in clutch.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClutchScale — We come in clutch.",
    description:
      "3D flagship websites, custom apps, 24/7 AI voice agents, and automated revenue pipelines.",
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
  themeColor: "#0A060E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${jetbrainsMono.variable} ${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-porcelainText antialiased">
        <CinematicPolishLayer />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
