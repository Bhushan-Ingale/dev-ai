import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const octin = localFont({
  src: [
    {
      path: "../../public/fonts/Octin College Rg.otf", // Adjust path based on where you put the file
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-octin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevAI | Intelligent Project Analytics",
  description: "AI-powered code analytics for educational institutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* CHANGED: bg-gray-50 -> bg-devai-gold */}
      <body
        className={`${octin.variable} ${inter.variable} bg-devai-gold text-devai-teal antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
