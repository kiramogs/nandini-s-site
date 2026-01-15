import type { Metadata, Viewport } from "next";
import { Caveat, Dancing_Script, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import CursorTrail from "@/components/CursorTrail";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Little Sunshine for You 💕",
  description: "For my love, Nandini",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "A Little Sunshine for You",
    description: "A special place made with love",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F1E8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/cursor-heart.svg" as="image" type="image/svg+xml" />
      </head>
      <body className={cn(
        inter.className,
        caveat.variable,
        dancingScript.variable,
        inter.variable,
        "bg-[#F5F1E8] text-[#4A4A4A] antialiased overflow-x-hidden"
      )}>
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
