import type { Metadata } from "next";
import { Cinzel, Manjari } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: '--font-cinzel',
  display: 'swap',
});

const manjari = Manjari({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-malayalam',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Vadakkumpuram Vishnumaya Kuttichathan Temple | Divine Blessings",
  description: "Experience the divine power and blessings of Vadakkumpuram Vishnumaya Kuttichathan Temple. Book poojas, darshan, and receive spiritual guidance.",
  keywords: "Vishnumaya, Kuttichathan, Temple, Vadakkumpuram, Pooja, Darshan, Divine Blessings",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cinzel.variable} ${manjari.variable} antialiased bg-divine-bg`}>
        {children}
      </body>
    </html>
  );
}
