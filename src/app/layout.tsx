import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-data",
});

export const metadata: Metadata = {
  title: "ClearFlow - Engineered Data Automation",
  description: "We eliminate repetitive spreadsheet work for Canadian SMEs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${space.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#F8FAFC] text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
