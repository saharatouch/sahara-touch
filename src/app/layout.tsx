import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahara Touch",
  description:
    "Book apartments, cars, tours and airport transfers across Southern Morocco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth"
    >
      <body className="min-h-full bg-[#FBF7F2] text-[#1E1E1E] antialiased">
        {children}
      </body>
    </html>
  );
}
