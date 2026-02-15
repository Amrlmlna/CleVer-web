import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CleVer - The Smart CV Builder",
  description: "Create professional CVs in minutes with AI-powered suggestions.",
};

import Navigation from "@/components/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="antialiased bg-black text-white selection:bg-white selection:text-black font-sans">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
