import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import PwaAndLanguageProvider from "@/components/PwaAndLanguageProvider";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const cormorantSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sahara Touch - STOUCH",
  description:
    "Book apartments, cars, tours and airport transfers across Southern Morocco.",
  manifest: "/manifest.json",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "STOUCH",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F3040",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`h-full scroll-smooth ${jakartaSans.variable} ${cormorantSerif.variable} ${arabicFont.variable}`}
    >
      <body className="min-h-full bg-[#FBF7F2] font-sans text-[#1E1E1E] antialiased">
        <PwaAndLanguageProvider>{children}</PwaAndLanguageProvider>
      </body>
    </html>
  );
}