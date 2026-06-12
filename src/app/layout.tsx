import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-serif",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "SpiceBistro | Experience the Taste of Indian Cuisine",
  description: "Discover authentic Indian curry, tandoori, slow-cooked dumpukht biryanis and exotic delights at SpiceBistro.",
};

import BottomCartBar from "@/components/BottomCartBar";
import CartDrawer from "@/components/CartDrawer";
import BackgroundDecoration from "@/components/BackgroundDecoration";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`} style={{ scrollBehavior: 'smooth' }}>
      <body className="bg-cream-bg text-text-dark antialiased">
        <CartProvider>
          {children}
          <BottomCartBar />
          <CartDrawer />
          <BackgroundDecoration />
        </CartProvider>
      </body>
    </html>
  );
}
