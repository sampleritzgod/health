import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";
import Loader from "@/components/loader";
import CustomCursor from "@/components/custom-cursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aethera Wellness | Luxury Longevity & Integrative Healthcare",
  description:
    "A private medical sanctuary restoring cellular integrity and biological longevity through high-frequency medicine, bespoke hormone balance, and diagnostic mapping.",
  keywords: [
    "Aethera Wellness",
    "Luxury Healthcare",
    "Longevity Medicine",
    "Hormone Therapy",
    "Cellular Repair",
    "Diagnostics",
  ],
  authors: [{ name: "Aethera Wellness" }],
  openGraph: {
    title: "Aethera Wellness | Luxury Longevity & Integrative Healthcare",
    description:
      "A private medical sanctuary restoring cellular integrity and biological longevity through high-frequency medicine.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aethera Wellness | Luxury Longevity & Integrative Healthcare",
    description:
      "A private medical sanctuary restoring cellular integrity and biological longevity through high-frequency medicine.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-luxury-bg text-luxury-text relative">
        {/* Cinematic Intro Loader */}
        <Loader />

        {/* Global Noise Texture Overlay */}
        <div className="noise-overlay" />

        {/* Interactive Custom Cursor & Spotlight */}
        <CustomCursor />

        {/* Smooth Scrolling Provider */}
        <SmoothScrollProvider>
          <div className="flex-1 flex flex-col w-full relative z-10">
            {children}
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
