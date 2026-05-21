import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { RootLayoutClient } from "./layout-client";
import { RootChrome } from "@/components/RootChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sudhan Polymers - Premium Industrial Products",
  description: "Explore premium industrial products and manufacturing solutions from Sudhan Polymers. High-quality materials for construction and manufacturing sectors.",
  keywords: ["industrial products", "manufacturing", "construction materials", "polymer", "tiles"],
  openGraph: {
    title: "Sudhan Polymers - Premium Industrial Products",
    description: "Explore our premium industrial products and solutions",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <RootLayoutClient>
          <RootChrome>{children}</RootChrome>
        </RootLayoutClient>
      </body>
    </html>
  );
}
