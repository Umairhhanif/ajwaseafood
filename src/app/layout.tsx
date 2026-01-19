import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Ajwa Foods Enterprises | Premium Frozen Seafood Supplier from Pakistan",
  description: "Leading frozen seafood supplier from Pakistan since 2000. We export premium quality fish, shellfish, shrimps, and squid from the Arabian Sea (FAO 51) to China, Thailand, Malaysia, Indonesia, Middle East, and more.",
  keywords: "frozen seafood, Pakistan seafood, fish exporter, shrimp supplier, crab exporter, Arabian Sea fish, FAO 51, seafood supplier",
  authors: [{ name: "Ajwa Foods Enterprises" }],
  openGraph: {
    title: "Ajwa Foods Enterprises | Premium Frozen Seafood",
    description: "Leading frozen seafood supplier from Pakistan - Fish, Shellfish, Shrimps & Squid",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
